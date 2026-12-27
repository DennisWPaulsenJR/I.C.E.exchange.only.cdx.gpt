"use strict";

// Deterministic integration checks for the existing opt-in ephemeral route.
// Real popup/background/content/demo sources run in isolated Node VM contexts;
// Chrome APIs, the selected tab, and the page DOM are synthetic stubs.
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const backgroundSource = read("background.js");
const contentSource = read("content.js");
const bundleSource = read("contextual-pipeline-demo-bundle.js");
const registrySource = read("core-resource-method-registry.js");
let checks = 0;
function check(value, label) {
  assert.ok(value, label);
  checks += 1;
}
function equal(actual, expected, label) {
  assert.deepStrictEqual(actual, expected, label);
  checks += 1;
}
function fixedDate() {
  const FixedDate = class extends Date {
    constructor(...args) { super(...(args.length ? args : ["2026-11-14T00:00:00.000Z"])); }
    static now() { return 1794614400000; }
  };
  return FixedDate;
}

function createMethodExecutionTripwire() {
  const invocations = [];
  return Object.freeze({
    invoke(methodDescriptor, implementation) {
      const methodId = typeof methodDescriptor?.methodId === "string" ? methodDescriptor.methodId : "UNKNOWN_METHOD";
      invocations.push(methodId);
      throw new Error(`UNEXPECTED_REGISTERED_METHOD_INVOCATION:${methodId}:${typeof implementation}`);
    },
    count() { return invocations.length; },
    ids() { return invocations.slice(); }
  });
}

function element(tagName, children = []) {
  return {
    nodeType: 1,
    tagName,
    childNodes: children,
    hidden: false,
    isContentEditable: false,
    classList: { contains: () => false },
    dataset: {},
    textContent: children.map((item) => item.nodeValue || item.textContent || "").join(""),
    closest: () => null,
    getAttribute: () => null
  };
}

function makeContentBridge(options) {
  const registered = { message: null };
  const document = {
    body: null,
    documentElement: null,
    title: options.title || "Public test article",
    querySelectorAll: () => [],
    querySelector: () => null,
    addEventListener: () => {},
    removeEventListener: () => {},
    getElementById: () => null
  };
  const chrome = {
    runtime: {
      id: "test-extension-id",
      onMessage: { addListener: (listener) => { registered.message = listener; } },
      sendMessage: async () => { throw new Error("unexpected content-to-background message"); }
    },
    storage: {
      local: { get: async () => ({}), set: async () => { throw new Error("content storage write prohibited"); } },
      sync: { get: async (defaults) => defaults || {}, set: async () => { throw new Error("sync write prohibited"); } },
      onChanged: { addListener: () => {} }
    }
  };
  const window = {
    __ICE_FORMATTER_CONTENT__: false,
    addEventListener: () => {},
    removeEventListener: () => {},
    getComputedStyle: () => ({ display: "block", visibility: "visible", opacity: "1" }),
    ICESacredFormatterEngine: {
      create: async () => ({ countDivineReferences: () => 0 })
    }
  };
  const location = { href: options.url || "https://public.example.test/article", hostname: "public.example.test", pathname: "/article" };
  const context = {
    window, document, location, chrome, console: { debug: () => {}, warn: () => {}, error: () => {} },
    Node: { ELEMENT_NODE: 1, TEXT_NODE: 3 }, CSS: { escape: (value) => value },
    Date: fixedDate(), setTimeout, clearTimeout, Promise, Map, Set, Array, Object, String, Number, Boolean, RegExp, JSON, Math
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(contentSource, context, { filename: "content.js" });
  check(typeof registered.message === "function", "real content listener registered");
  document.body = element("MAIN", [{ nodeType: 3, nodeValue: options.text }]);
  document.documentElement = document.body;
  return {
    capture: async () => {
      if (options.captureFailure) return { ok: false, error: options.captureFailure };
      return new Promise((resolve) => {
        const handled = registered.message(
          { type: "ICE_CAPTURE_PAGE_TEXT_EPHEMERAL" },
          { tab: { id: options.tabId } },
          (response) => resolve(response)
        );
        if (handled !== true) resolve({ ok: false, error: "CONTENT_LISTENER_DID_NOT_KEEP_CHANNEL_OPEN" });
      });
    }
  };
}

function makeEnvironment(overrides = {}) {
  const state = {
    tabId: 41,
    url: "https://public.example.test/article",
    active: true,
    generation: 7,
    tabReads: 0,
    generationReads: 0,
    captureRequests: 0,
    storageWrites: 0,
    providerCalls: 0,
    normalPipelineCalls: 0,
    listener: null,
    onUpdated: null,
    onRemoved: null,
    pageSignals: {
      inspectionVersion: "r1", hasSupportedPublicStructure: true, hasPasswordField: false,
      hasSensitiveForm: false, hasPrivateMessagingMarker: false, hasEditablePrivateSurface: false
    },
    ...overrides
  };
  const text = state.text || "The gate was open. The gate was locked. The source does not state whether the gate was inspected by the operator.";
  state.text = text;
  const methodTripwire = createMethodExecutionTripwire();
  const content = makeContentBridge({ text, tabId: state.tabId, url: state.url, title: "Public valve report", captureFailure: state.captureFailure });
  const localStorage = {
    get: async () => {
      state.generationReads += 1;
      if (Array.isArray(state.generationSequence)) {
        const ix = Math.min(state.generationReads - 1, state.generationSequence.length - 1);
        return { ICE_STUDY_GENERATION: state.generationSequence[ix] };
      }
      return { ICE_STUDY_GENERATION: state.generation };
    },
    set: async () => { state.storageWrites += 1; throw new Error("persistent storage write prohibited"); },
    remove: async () => { state.storageWrites += 1; throw new Error("persistent storage removal prohibited"); }
  };
  const chrome = {
    runtime: {
      getURL: (name) => `chrome-extension://test-extension-id/${name}`,
      onInstalled: { addListener: () => {} },
      onMessage: { addListener: (listener) => { state.listener = listener; } }
    },
    tabs: {
      onUpdated: { addListener: (listener) => { state.onUpdated = listener; } },
      onRemoved: { addListener: (listener) => { state.onRemoved = listener; } },
      get: async (tabId) => {
        state.tabReads += 1;
        if (tabId !== state.tabId) throw new Error("tab not found");
        if (state.changeUrlAtTabRead === state.tabReads) state.url = state.changedUrl;
        if (state.deactivateAtTabRead === state.tabReads) state.active = false;
        return { id: tabId, url: state.url, active: state.active };
      },
      sendMessage: async (tabId, message) => {
        if (message?.type !== "ICE_CAPTURE_PAGE_TEXT_EPHEMERAL") throw new Error("unexpected tab message");
        state.captureRequests += 1;
        if (state.cancelOnCapture && state.onUpdated) state.onUpdated(tabId, { url: "https://changed.example.test/" });
        return content.capture();
      }
    },
    scripting: { executeScript: async ({ target, func }) => {
      if (target?.tabId !== state.tabId) throw new Error("unexpected scripted tab");
      return [{ result: func() }];
    } },
    storage: {
      local: localStorage,
      sync: { get: async () => ({}), set: async () => { state.storageWrites += 1; throw new Error("sync write prohibited"); } },
      session: { get: async () => ({}), set: async () => { state.storageWrites += 1; throw new Error("session write prohibited"); }, remove: async () => { state.storageWrites += 1; throw new Error("session removal prohibited"); } }
    }
  };
  const pageDocument = {
    title: state.pageTitle || "Public valve report",
    body: { innerText: state.pageText || text },
    querySelector: (selector) => {
      if (selector === "article, main, [role=main]") return state.pageSignals.hasSupportedPublicStructure ? {} : null;
      if (selector === 'input[type="password"]') return state.pageSignals.hasPasswordField ? {} : null;
      if (selector.startsWith("form input[autocomplete")) return state.pageSignals.hasSensitiveForm ? {} : null;
      if (selector === '[contenteditable="true"], textarea') return state.pageSignals.hasEditablePrivateSurface ? {} : null;
      return null;
    }
  };
  const context = {
    chrome, document: pageDocument, console: { log: () => {}, debug: () => {}, warn: () => {}, error: () => {} },
    Date: fixedDate(), crypto: crypto.webcrypto, setTimeout, clearTimeout, Promise, Map, Set,
    Array, Object, String, Number, Boolean, RegExp, JSON, Math, Uint32Array, URL,
    invokeRegisteredResourceMethod: methodTripwire.invoke,
    fetch: async () => { state.providerCalls += 1; throw new Error("external provider call prohibited"); },
    XMLHttpRequest: class { constructor() { state.providerCalls += 1; throw new Error("external provider call prohibited"); } },
    importScripts: (...names) => {
      for (const name of names) {
        if (name === "contextual-pipeline-demo-bundle.js") vm.runInContext(bundleSource, context, { filename: name });
      }
    }
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(backgroundSource, context, { filename: "background.js" });
  // A VM-only tripwire proves the demo route never enters the separately
  // defined regular analysis pipeline; it cannot execute that pipeline.
  context.runFullAnalysisPipeline = () => {
    state.normalPipelineCalls += 1;
    throw new Error("normal application pipeline invocation prohibited in demo integration QA");
  };
  check(typeof state.listener === "function", "real background message listener registered");
  return { state, context, methodTripwire };
}

async function send(environment, message, sender) {
  const { state } = environment;
  return new Promise((resolve) => {
    const keepOpen = state.listener(message, sender, resolve);
    if (keepOpen !== true) resolve(undefined);
  });
}
const popupSender = { url: "chrome-extension://test-extension-id/popup.html" };
function runMessage(tabId = 41, suffix = "0001", extra = {}) {
  return { type: "ICE_CONTEXTUAL_PIPELINE_DEMO_RUN", tabId, runId: `contextual-demo-test-run-${suffix}`, ...extra };
}

async function main() {
  // Prove the tripwire increments at an actual test-only invocation boundary,
  // throws before application code can execute, and records the method ID.
  {
    const tripwire = createMethodExecutionTripwire();
    let harmlessMethodBodyRan = false;
    let failure = "";
    try {
      tripwire.invoke({ methodId: "method.qa-harmless-tripwire" }, () => { harmlessMethodBodyRan = true; });
    } catch (error) {
      failure = error.message;
    }
    check(failure === "UNEXPECTED_REGISTERED_METHOD_INVOCATION:method.qa-harmless-tripwire:function", "synthetic method invocation is caught immediately");
    equal(tripwire.count(), 1, "synthetic method invocation increments tripwire");
    equal(tripwire.ids(), ["method.qa-harmless-tripwire"], "tripwire preserves invoked method identity");
    check(!harmlessMethodBodyRan, "tripwire blocks test-only method body before execution");
  }

  // Authorization and closed request shape.
  {
    const env = makeEnvironment();
    const rejected = await send(env, runMessage(), { url: "https://attacker.example/" });
    check(rejected?.reason === "DEMO_POPUP_ACTIVATION_REQUIRED", "non-popup sender rejected");
    equal(env.state.tabReads, 0, "unauthorized request stops before tab access");
    const extra = await send(env, runMessage(41, "0002", { capture: { text: "substitute" } }), popupSender);
    check(extra?.reason === "DEMO_POPUP_ACTIVATION_REQUIRED", "unexpected request field rejected");
    equal(env.state.captureRequests, 0, "invalid request does not capture");
  }

  // Actual content listener → background listener → actual demo bundle.
  {
    const env = makeEnvironment();
    const response = await send(env, runMessage(), popupSender);
    check(response?.ok === true, "valid route returns successful result");
    check(response.result?.artifactMode === "ephemeral-selected-page-in-memory", "result is explicitly ephemeral");
    const capture = response.result.source;
    check(typeof capture.captureId === "string" && capture.captureId.length > 0, "content capture identity reaches result");
    equal(capture.url, env.state.url, "captured URL preserved");
    equal(capture.title, "Public valve report", "captured title preserved");
    equal(capture.sourceEvidence.codeUnits, env.state.text.length, "captured text length preserved");
    equal(capture.provenance.adapterId, "plain-text-v1", "adapter identity preserved");
    equal(capture.provenance.capturedAt, "2026-11-14T00:00:00.000Z", "capture timestamp preserved");
    check(typeof capture.sourceScopeId === "string" && capture.sourceScopeId.length > 0, "scope generated for same capture");
    equal(capture.studyGeneration, 7, "generation preserved through M1/CSP/planner");
    equal(response.result.perception.source.sourceScopeId, capture.sourceScopeId, "M1 uses result scope");
    equal(response.result.perception.source.studyGeneration, capture.studyGeneration, "M1 uses result generation");
    equal(response.result.situation.input.sourceScopeId, capture.sourceScopeId, "CSP uses same source scope");
    equal(response.result.situation.input.studyGeneration, capture.studyGeneration, "CSP uses same generation");
    equal(response.result.inquiryPlan.source.sourceScopeId, capture.sourceScopeId, "inquiry plan retains source scope");
    equal(response.result.inquiryPlan.source.studyGeneration, capture.studyGeneration, "inquiry plan retains generation");
    equal(response.result.perception.source.sourceIdentity.sourceUrl, capture.url, "M1 source identity retains URL");
    equal(response.result.perception.source.sourceId, capture.captureId, "M1 source identity retains capture ID");
    equal(response.result.perception.source.sourceIdentity.sourceTitle, capture.title, "M1 source identity retains title");
    equal(response.result.perception.source.sourceIdentity.sourceAdapter.adapterId, capture.provenance.adapterId, "M1 source identity retains adapter ID");
    equal(response.result.perception.source.text, env.state.text, "M1 receives exact captured text");
    check(response.result.perception.findings.unresolved.length > 0, "M1 leaves uncertainty unresolved");
    check(response.result.situation.unresolvedComparisons.length > 0, "CSP retains unresolved comparison");
    check(response.result.inquiryPlan.explicitUnknowns.length > 0, "planner preserves explicit unknowns");
    let verifiedEvidenceSpans = 0;
    for (const finding of Object.values(response.result.perception.findings).flat()) {
      for (const span of finding?.evidence || []) {
        check(Number.isInteger(span.start) && Number.isInteger(span.end) && span.start >= 0 && span.end <= env.state.text.length, "evidence offsets are valid normalized-capture UTF-16 positions");
        equal(env.state.text.slice(span.start, span.end), span.quote, "evidence span matches captured-text slice");
        verifiedEvidenceSpans += 1;
      }
    }
    check(verifiedEvidenceSpans > 0, "at least one M1 evidence span was verified");
    check(response.result.authority.acceptedKnowledge === false, "pipeline result is not accepted knowledge");
    check(response.result.authority.executionAuthority === "none" && response.result.authority.persistenceAuthority === "none", "no execution or persistence authority");
    check(response.result.inquiryPlan.authority.acceptedKnowledge === false, "candidate questions remain non-authoritative");
    check(response.result.inquiryPlan.candidateQuestions.every((item) => item.authority?.acceptedKnowledge === false), "every candidate question remains non-authoritative");
    check(response.result.registry.methods.every((item) => item.validationStatus === "RESTRICTED" && item.eligibility.eligible === false), "demo methods remain restricted and ineligible");
    equal(env.state.captureRequests, 1, "one ephemeral content capture requested");
    equal(env.state.storageWrites, 0, "route performs no persistent writes");
    equal(env.state.providerCalls, 0, "route performs no provider calls");
    equal(env.methodTripwire.count(), 0, "ordinary route has zero calls crossing registered-method invocation boundary");
    equal(Object.keys(response.result.registry.methods[0]).some((key) => typeof response.result.registry.methods[0][key] === "function"), false, "route exposes no callable registered method descriptor");
    equal(env.state.normalPipelineCalls, 0, "route does not invoke normal analysis pipeline");
  }

  // Rejections at existing source, size, selected-tab, navigation, generation,
  // and disposal boundaries; each uses a fresh isolated runtime.
  {
    const env = makeEnvironment({ tabId: -1 });
    const response = await send(env, runMessage(-1, "0003"), popupSender);
    equal(response?.reason, "INVALID_TAB_REFERENCE", "negative tab reference rejected");
    equal(env.state.tabReads, 0, "invalid tab rejected before browser access");
  }
  {
    const env = makeEnvironment({ active: false });
    const response = await send(env, runMessage(41, "0004"), popupSender);
    equal(response?.reason, "TAB_IS_NOT_SELECTED_ACTIVE_TAB", "inactive tab rejected");
    equal(env.state.captureRequests, 0, "inactive tab rejected before capture");
  }
  {
    const env = makeEnvironment({ url: "file:///private.html" });
    const response = await send(env, runMessage(41, "0005"), popupSender);
    equal(response?.reason, "UNSUPPORTED_PAGE_CONTEXT", "private file URL rejected by existing pipeline");
  }
  {
    const env = makeEnvironment({ pageSignals: { inspectionVersion: "r1", hasSupportedPublicStructure: true, hasPasswordField: true, hasSensitiveForm: false, hasPrivateMessagingMarker: false, hasEditablePrivateSurface: false } });
    const response = await send(env, runMessage(41, "0006"), popupSender);
    equal(response?.reason, "SENSITIVE_PAGE_CONTEXT", "sensitive page signal rejected");
  }
  {
    const env = makeEnvironment({ pageTitle: "Private message archive" });
    const response = await send(env, runMessage(41, "0015"), popupSender);
    equal(response?.reason, "SENSITIVE_PAGE_CONTEXT", "private-message page marker rejected from inspected page context");
  }
  {
    const env = makeEnvironment({ text: "x".repeat(100001) });
    const response = await send(env, runMessage(41, "0007"), popupSender);
    equal(response?.reason, "CAPTURE_SIZE_LIMIT_EXCEEDED", "oversized capture rejected");
  }
  {
    const env = makeEnvironment({ changeUrlAtTabRead: 2, changedUrl: "https://navigated.example.test/" });
    const response = await send(env, runMessage(41, "0008"), popupSender);
    equal(response?.reason, "TAB_URL_CHANGED", "navigation after capture rejected before perception");
  }
  {
    const env = makeEnvironment({ deactivateAtTabRead: 2 });
    const response = await send(env, runMessage(41, "0009"), popupSender);
    equal(response?.reason, "TAB_NO_LONGER_SELECTED_ACTIVE", "tab losing active state rejected");
  }
  {
    const env = makeEnvironment({ generationSequence: [7, 8] });
    const response = await send(env, runMessage(41, "0010"), popupSender);
    equal(response?.reason, "STUDY_GENERATION_CHANGED", "generation change after capture rejected before perception");
  }
  {
    const env = makeEnvironment({ changeUrlAtTabRead: 3, changedUrl: "https://changed-before-display.example.test/" });
    const response = await send(env, runMessage(41, "0013"), popupSender);
    equal(response?.reason, "TAB_URL_CHANGED", "navigation before presentation rejects completed candidate output");
  }
  {
    const env = makeEnvironment({ generationSequence: [7, 7, 8] });
    const response = await send(env, runMessage(41, "0014"), popupSender);
    equal(response?.reason, "STUDY_GENERATION_CHANGED", "generation change before presentation rejects completed candidate output");
  }
  {
    const env = makeEnvironment({ captureFailure: "SYNTHETIC_CAPTURE_FAILURE" });
    const response = await send(env, runMessage(41, "0011"), popupSender);
    equal(response?.reason, "SYNTHETIC_CAPTURE_FAILURE", "content capture failure is returned without substitution");
  }
  {
    const env = makeEnvironment({ cancelOnCapture: true });
    const response = await send(env, runMessage(41, "0012"), popupSender);
    equal(response?.reason, "RUN_CANCELLED", "in-flight navigation cancellation is honored");
  }

  // The pre-existing normal pipeline message remains separate and is never
  // emitted by this route. Source checks are supplementary; execution above
  // exercised the real background handler and generated demo bundle.
  check(!/runFullAnalysisPipeline\(/.test(backgroundSource.slice(backgroundSource.indexOf("Default-disabled contextual-pipeline demonstration"), backgroundSource.indexOf("let sourceSetReviewBridge"))), "demo runner source does not invoke normal pipeline");
  check(!/chrome\.storage\.(?:set|remove|clear)/.test(backgroundSource.slice(backgroundSource.indexOf("Default-disabled contextual-pipeline demonstration"), backgroundSource.indexOf("let sourceSetReviewBridge"))), "demo runner source contains no storage writes");
  check(!/\bfetch\s*\(|\bXMLHttpRequest\b/.test(bundleSource), "demo bundle has no external provider transport");
  check(/Pure in-memory validation and discovery only/i.test(registrySource), "registry implementation declares validation/discovery only");
  check(!/executeMethod|invokeMethod|methodExecutor|methodDispatcher/i.test(registrySource), "registry module has no method execution dispatcher");
  check(!/executeMethod|invokeMethod|methodExecutor|methodDispatcher/i.test(bundleSource), "demo bundle has no registered-method dispatcher");
  console.log(JSON.stringify({ status: "PASS", checks, route: "real background handler + real content capture listener + generated contextual demo bundle", methodInvocationTripwire: "synthetic boundary proved; ordinary route count 0; registry exposes no execution dispatcher", browser: "not launched; synthetic Chrome and DOM stubs", persistenceWrites: 0, providers: 0, consequentialMethods: 0, normalPipelineCalls: 0 }, null, 2));
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : error);
  process.exitCode = 1;
});
