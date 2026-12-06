"use strict";
(() => {
  // locale/en.json
  var en_default = {
    meta: {
      title: "DSH Git Bash on Windows",
      description: "Run commands with Git Bash on Windows x64 under DSH's current sandbox policy.",
      detail: "README.md"
    },
    messages: {
      "form.unavailable": "Settings unavailable",
      "path.label": "Git Bash path",
      "path.placeholder": "Leave blank to find Git Bash automatically",
      "path.hint": "Enter the full path to bash.exe, which DSH uses to run commands.",
      "action.saveRebuild": "Save and rebuild",
      "action.rebuilding": "Rebuilding\u2026",
      "save.failed": "Could not save the path",
      "save.review": "Changes were not saved",
      "save.reviewDetail": "Last saved path: {path}. Review it and try again.",
      "save.reviewEmpty": "The last saved path is empty.",
      "rebuild.ok": "Runtime rebuilt",
      "rebuild.failed": "Could not rebuild the runtime",
      "rebuild.failedAfterSave": "Path saved, but runtime rebuild failed",
      "error.separator": "; ",
      "error.unknown": "Unknown error.",
      "error.httpStatus": "HTTP {status}",
      "error.dshManifestPath": "{variable} must be an absolute {manifest} path.",
      "error.dshNotInstalled": "No installed DSH found; set {variable} to its absolute {manifest} path.",
      "error.dshVersion": "Expected {packageName} {version}; review compatibility before using this installation.",
      "error.multipleDshInstallations": "Found {count} DSH installations; select one with {variable}.",
      "error.pluginPlatform": "This plugin runs only on native Windows x64.",
      "error.runtimePlatform": "Native Windows x64 is required for the Git Bash runtime.",
      "error.toolingPlatform": "Installed DSH tooling requires native Windows x64 Node.",
      "error.pluginUsage": "Usage: {command}",
      "error.purgeUsage": "Usage: {command}",
      "error.purgeIncomplete": "Runtime cleanup and uninstallation are incomplete.",
      "error.removalBlocked": "Runtime cleanup is incomplete; package removal was not started. Close every DSH instance sharing this DSH home and resolve the reported obstruction before retrying.",
      "error.customizedModule": "Cannot adapt the customized {id} module; the shell was not replaced.",
      "error.profileRequired": "Git Bash requires a DSH profile context.",
      "error.shellEntryRequired": "The native {entry} entry is required.",
      "error.changedBeforeConfinement": "Git Bash runtime changed before confinement.",
      "error.changedDuringConfinement": "Git Bash runtime changed during command preparation.",
      "error.commandRangeUnconfirmed": "DSH command range settlement was not confirmed.",
      "error.executionPolicyRequired": "Git Bash requires a resolved DSH execution policy.",
      "error.unexpectedShellArguments": "Unexpected DSH shell argv; the command did not run.",
      "error.workspaceOverlap": "Workspace must not overlap Git source or runtime cache.",
      "error.pinRetired": "Runtime generation pin is retired.",
      "error.preparationSuperseded": "Git Bash runtime preparation was superseded.",
      "error.priorCleanupFailed": "Previous runtime cleanup failed.",
      "error.providerCleanupFailed": "Git Bash provider failed to release owned resources.",
      "error.providerStopping": "The Git Bash provider is stopping.",
      "error.rebuildBusy": "Git Bash runtime rebuilding is busy.",
      "error.gitNotFound": "Supported Git for Windows was not found. In the Git Bash path field, enter the absolute path to {bin} or {usrBin}.",
      "error.unsupportedRuntimeEntry": "Unsupported Git runtime entry: {path}",
      "error.sourceChanged": "Git changed during preparation.",
      "error.cacheOverlap": "The Git installation and the runtime cache must not overlap.",
      "error.cacheOwner": "Could not verify that the cache directory {path} belongs to this plugin.",
      "error.cacheOwnershipChanged": "Cache ownership changed: {path}",
      "error.generationAfterPreflight": "Generation appeared after purge preflight: {name}",
      "error.purgeCloseFailed": "Runtime purge failed to close native resources.",
      "error.viewPathBudget": "The runtime view path exceeds 260 bytes. Use a shorter DSH home: {path}",
      "error.absoluteWindowsPath": "Expected an ordinary absolute Windows path: {path}",
      "error.canonicalPathTooLong": "Canonical path exceeds the supported bound: {path}",
      "error.invalidChildName": "Invalid child name: {name}",
      "error.ntfsRequired": "The path {path} must be on an NTFS volume.",
      "error.volumeBoundaryChanged": "Volume boundary changed: {path}",
      "error.ordinaryEntryRequired": "Expected ordinary {kind}: {path}",
      "error.fileSizeChanged": "Size changed while reading {path}. Expected {size} bytes and read {read}.",
      "error.fileTooLarge": "{path} has {size} bytes. The limit is {limit} bytes.",
      "error.cannotUnlinkDirectory": "Expected an unlinkable name, not a directory: {path}",
      "error.directoryIdentityChanged": "Directory identity changed: {path}",
      "error.directoryRedirected": "Directory path redirected: {path}",
      "error.directoryRollbackFailed": "Directory admission and cleanup failed: {path}",
      "error.junctionRollbackFailed": "Junction admission and cleanup failed: {path}",
      "error.reparsePoint": "Unexpected reparse point at {path}.",
      "error.unexpectedJunction": "Unexpected runtime junction: {path}",
      "error.unsupportedReparseTag": "Unsupported reparse tag at {path}"
    }
  };

  // locale/zh.json
  var zh_default = {
    meta: {
      title: "DSH Git Bash on Windows",
      description: "\u5728 Windows x64 \u4E0A\u4F7F\u7528 Git Bash \u6267\u884C\u547D\u4EE4\uFF0C\u9075\u5FAA DSH \u5F53\u524D\u7684\u6C99\u7BB1\u7B56\u7565\u3002",
      detail: "README.zh.md"
    },
    messages: {
      "form.unavailable": "\u914D\u7F6E\u4E0D\u53EF\u7528",
      "path.label": "Git Bash \u8DEF\u5F84",
      "path.placeholder": "\u7559\u7A7A\u5219\u81EA\u52A8\u67E5\u627E Git Bash \u8DEF\u5F84",
      "path.hint": "\u586B\u5199 bash.exe \u7684\u5B8C\u6574\u8DEF\u5F84\uFF0CDSH \u4F1A\u7528\u5B83\u8FD0\u884C\u547D\u4EE4\u3002",
      "action.saveRebuild": "\u4FDD\u5B58\u5E76\u91CD\u5EFA",
      "action.rebuilding": "\u6B63\u5728\u91CD\u5EFA\u2026",
      "save.failed": "\u8DEF\u5F84\u4FDD\u5B58\u5931\u8D25",
      "save.review": "\u672A\u4FDD\u5B58",
      "save.reviewDetail": "\u6700\u8FD1\u4FDD\u5B58\u7684\u8DEF\u5F84\u4E3A {path}\uFF0C\u8BF7\u6838\u5BF9\u540E\u91CD\u8BD5\u3002",
      "save.reviewEmpty": "\u6700\u8FD1\u4FDD\u5B58\u7684\u8DEF\u5F84\u4E3A\u7A7A",
      "rebuild.ok": "\u8FD0\u884C\u73AF\u5883\u5DF2\u91CD\u5EFA",
      "rebuild.failed": "\u8FD0\u884C\u73AF\u5883\u91CD\u5EFA\u5931\u8D25",
      "rebuild.failedAfterSave": "\u8DEF\u5F84\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u8FD0\u884C\u73AF\u5883\u91CD\u5EFA\u5931\u8D25",
      "error.separator": "\uFF1B",
      "error.unknown": "\u672A\u77E5\u9519\u8BEF\u3002",
      "error.httpStatus": "HTTP {status}",
      "error.dshManifestPath": "{variable} \u5FC5\u987B\u662F {manifest} \u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002",
      "error.dshNotInstalled": "\u672A\u627E\u5230\u5DF2\u5B89\u88C5\u7684 DSH\u3002\u8BF7\u5C06 {variable} \u8BBE\u4E3A\u5176 {manifest} \u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002",
      "error.dshVersion": "\u9700\u8981 {packageName} {version}\u3002\u5347\u7EA7\u524D\u8BF7\u6838\u5BF9\u6B64\u5B89\u88C5\u7684\u517C\u5BB9\u6027\u3002",
      "error.multipleDshInstallations": "\u53D1\u73B0 {count} \u4E2A DSH \u5B89\u88C5\uFF0C\u8BF7\u7528 {variable} \u6307\u5B9A\u5176\u4E2D\u4E00\u4E2A\u3002",
      "error.pluginPlatform": "\u6B64\u63D2\u4EF6\u4EC5\u652F\u6301\u539F\u751F Windows x64\u3002",
      "error.runtimePlatform": "Git Bash \u8FD0\u884C\u65F6\u9700\u8981\u539F\u751F Windows x64\u3002",
      "error.toolingPlatform": "\u68C0\u67E5\u5DF2\u5B89\u88C5\u7684 DSH \u9700\u8981\u5728\u539F\u751F Windows x64 \u4E0A\u8FD0\u884C Node\u3002",
      "error.pluginUsage": "\u7528\u6CD5\uFF1A{command}",
      "error.purgeUsage": "\u7528\u6CD5\uFF1A{command}",
      "error.purgeIncomplete": "\u8FD0\u884C\u65F6\u6E05\u7406\u548C\u5378\u8F7D\u672A\u5B8C\u6210\u3002",
      "error.removalBlocked": "\u8FD0\u884C\u65F6\u6E05\u7406\u672A\u5B8C\u6210\uFF0C\u5C1A\u672A\u5F00\u59CB\u79FB\u9664\u5305\u3002\u8BF7\u5173\u95ED\u5171\u7528\u8BE5 DSH \u4E3B\u76EE\u5F55\u7684\u6240\u6709\u5B9E\u4F8B\uFF0C\u6392\u9664\u62A5\u544A\u7684\u963B\u788D\u540E\u91CD\u8BD5\u3002",
      "error.customizedModule": "\u65E0\u6CD5\u9002\u914D\u5DF2\u81EA\u5B9A\u4E49\u7684 {id} \u6A21\u5757\uFF0CShell \u672A\u88AB\u66FF\u6362\u3002",
      "error.profileRequired": "Git Bash \u9700\u8981 DSH \u914D\u7F6E\u4E0A\u4E0B\u6587\u3002",
      "error.shellEntryRequired": "\u7F3A\u5C11\u5FC5\u9700\u7684\u539F\u751F {entry} \u6761\u76EE\u3002",
      "error.changedBeforeConfinement": "\u5E94\u7528\u6C99\u7BB1\u9650\u5236\u524D\uFF0CGit Bash \u8FD0\u884C\u65F6\u5DF2\u53D1\u751F\u53D8\u5316\u3002",
      "error.changedDuringConfinement": "\u5E94\u7528\u6C99\u7BB1\u9650\u5236\u671F\u95F4\uFF0CGit Bash \u8FD0\u884C\u65F6\u53D1\u751F\u4E86\u53D8\u5316\u3002",
      "error.commandRangeUnconfirmed": "\u672A\u80FD\u786E\u8BA4 DSH \u547D\u4EE4\u6240\u5C5E\u7684\u8FDB\u7A0B\u5DF2\u5168\u90E8\u9000\u51FA\u3002",
      "error.executionPolicyRequired": "Git Bash \u9700\u8981\u5DF2\u89E3\u6790\u7684 DSH \u6267\u884C\u7B56\u7565\u3002",
      "error.unexpectedShellArguments": "DSH Shell \u53C2\u6570\u5F02\u5E38\uFF0C\u547D\u4EE4\u672A\u6267\u884C\u3002",
      "error.workspaceOverlap": "\u5DE5\u4F5C\u533A\u4E0D\u80FD\u4E0E Git \u6E90\u76EE\u5F55\u6216\u8FD0\u884C\u65F6\u7F13\u5B58\u91CD\u53E0\u3002",
      "error.pinRetired": "\u8BE5\u8FD0\u884C\u65F6\u4EE3\u7684\u56FA\u5B9A\u5F15\u7528\u5DF2\u64A4\u9500\u3002",
      "error.preparationSuperseded": "\u672C\u6B21 Git Bash \u8FD0\u884C\u65F6\u51C6\u5907\u5DF2\u88AB\u540E\u7EED\u64CD\u4F5C\u53D6\u4EE3\u3002",
      "error.priorCleanupFailed": "\u4E0A\u4E00\u6B21\u8FD0\u884C\u65F6\u6E05\u7406\u5931\u8D25\u3002",
      "error.providerCleanupFailed": "Git Bash \u6267\u884C\u5668\u672A\u80FD\u91CA\u653E\u5176\u6301\u6709\u7684\u8D44\u6E90\u3002",
      "error.providerStopping": "Git Bash \u6267\u884C\u5668\u6B63\u5728\u505C\u6B62\u3002",
      "error.rebuildBusy": "Git Bash \u8FD0\u884C\u73AF\u5883\u6B63\u5728\u91CD\u5EFA\u3002",
      "error.gitNotFound": "\u672A\u627E\u5230\u53D7\u652F\u6301\u7684 Git for Windows\u3002\u8BF7\u5C06 Git Bash \u8DEF\u5F84\u8BBE\u7F6E\u4E3A {bin} \u6216 {usrBin} \u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002",
      "error.unsupportedRuntimeEntry": "\u4E0D\u652F\u6301\u6B64 Git \u8FD0\u884C\u65F6\u6761\u76EE\uFF1A{path}\u3002",
      "error.sourceChanged": "Git \u5728\u51C6\u5907\u8FC7\u7A0B\u4E2D\u5DF2\u66F4\u6539\u3002",
      "error.cacheOverlap": "Git \u5B89\u88C5\u76EE\u5F55\u4E0E\u8FD0\u884C\u65F6\u7F13\u5B58\u76EE\u5F55\u4E0D\u80FD\u76F8\u540C\uFF0C\u4E5F\u4E0D\u80FD\u4E92\u76F8\u5305\u542B\u3002",
      "error.cacheOwner": "\u65E0\u6CD5\u786E\u8BA4\u7F13\u5B58\u76EE\u5F55 {path} \u5F52\u6B64\u63D2\u4EF6\u6240\u6709\u3002",
      "error.cacheOwnershipChanged": "\u7F13\u5B58\u76EE\u5F55\u7684\u6240\u6709\u6743\u5DF2\u6539\u53D8\uFF1A{path}\u3002",
      "error.generationAfterPreflight": "\u6E05\u9664\u9884\u68C0\u5B8C\u6210\u540E\u51FA\u73B0\u4E86\u8FD0\u884C\u65F6\u4EE3\uFF1A{name}\u3002",
      "error.purgeCloseFailed": "\u6E05\u9664\u8FD0\u884C\u65F6\u7F13\u5B58\u65F6\u672A\u80FD\u5173\u95ED\u539F\u751F\u8D44\u6E90\u3002",
      "error.viewPathBudget": "\u8FD0\u884C\u65F6\u89C6\u56FE\u8DEF\u5F84\u8D85\u51FA 260 \u5B57\u8282\u3002\u8BF7\u4F7F\u7528\u66F4\u77ED\u7684 DSH \u4E3B\u76EE\u5F55\uFF1A{path}\u3002",
      "error.absoluteWindowsPath": "\u9700\u8981\u5E38\u89C4 Windows \u7EDD\u5BF9\u8DEF\u5F84\uFF1A{path}\u3002",
      "error.canonicalPathTooLong": "\u89C4\u8303\u8DEF\u5F84\u8D85\u51FA\u652F\u6301\u7684\u957F\u5EA6\uFF1A{path}\u3002",
      "error.invalidChildName": "\u5B50\u9879\u540D\u79F0\u65E0\u6548\uFF1A{name}\u3002",
      "error.ntfsRequired": "\u8DEF\u5F84 {path} \u5FC5\u987B\u4F4D\u4E8E NTFS \u5377\u4E0A\u3002",
      "error.volumeBoundaryChanged": "\u5377\u8FB9\u754C\u5DF2\u6539\u53D8\uFF1A{path}\u3002",
      "error.ordinaryEntryRequired": "\u9700\u8981\u5E38\u89C4\u7684 {kind} \u7C7B\u578B\u6761\u76EE\uFF1A{path}\u3002",
      "error.fileSizeChanged": "\u8BFB\u53D6 {path} \u65F6\u5927\u5C0F\u53D1\u751F\u53D8\u5316\uFF0C\u9884\u671F {size} \u5B57\u8282\uFF0C\u8BFB\u5230 {read} \u5B57\u8282\u3002",
      "error.fileTooLarge": "{path} \u7684\u5927\u5C0F\u4E3A {size} \u5B57\u8282\uFF0C\u4E0A\u9650\u4E3A {limit} \u5B57\u8282\u3002",
      "error.cannotUnlinkDirectory": "\u9700\u8981\u53EF\u53D6\u6D88\u94FE\u63A5\u7684\u6761\u76EE\uFF0C\u4F46\u6B64\u8DEF\u5F84\u662F\u76EE\u5F55\uFF1A{path}\u3002",
      "error.directoryIdentityChanged": "\u76EE\u5F55\u8EAB\u4EFD\u5DF2\u6539\u53D8\uFF1A{path}\u3002",
      "error.directoryRedirected": "\u76EE\u5F55\u8DEF\u5F84\u88AB\u91CD\u5B9A\u5411\uFF1A{path}\u3002",
      "error.directoryRollbackFailed": "\u76EE\u5F55\u9A8C\u8BC1\u53CA\u56DE\u6EDA\u6E05\u7406\u5931\u8D25\uFF1A{path}\u3002",
      "error.junctionRollbackFailed": "\u76EE\u5F55\u8054\u63A5\u7684\u9A8C\u8BC1\u53CA\u6E05\u7406\u5931\u8D25\uFF1A{path}\u3002",
      "error.reparsePoint": "{path} \u662F\u610F\u5916\u7684\u91CD\u89E3\u6790\u70B9\u3002",
      "error.unexpectedJunction": "\u8FD0\u884C\u65F6\u76EE\u5F55\u8054\u63A5\u5F02\u5E38\uFF1A{path}\u3002",
      "error.unsupportedReparseTag": "\u8DEF\u5F84 {path} \u7684\u91CD\u89E3\u6790\u6807\u8BB0\u4E0D\u53D7\u652F\u6301\u3002"
    }
  };

  // src/locale/shared.ts
  function message(key, params) {
    return params === void 0 ? { key } : { key, params };
  }

  // src/locale/client.ts
  function asFailure(error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
  async function readFailure(response) {
    const text = await response.text();
    const status = `HTTP ${response.status}`;
    if (response.headers.get("content-type")?.includes("application/json")) {
      try {
        const failure = JSON.parse(text);
        if (typeof failure?.error === "string") return { ...failure, error: failure.error };
        if (failure && typeof failure === "object") {
          return { error: status, messages: failure.messages ?? [message("error.httpStatus", { status: response.status })], diagnostic: failure.diagnostic };
        }
      } catch {
      }
    }
    return text ? { error: text } : { error: status, messages: [message("error.httpStatus", { status: response.status })] };
  }
  function withCode(React, template, params) {
    if (!params) return template;
    return template.split(/(\{\w+\})/g).map((part, index) => {
      const name = part.slice(1, -1);
      return part.startsWith("{") && Object.hasOwn(params, name) ? React.createElement("code", { key: index, style: { overflowWrap: "anywhere" } }, String(params[name])) : part;
    });
  }
  function renderFailure(React, t, failure) {
    const h = React.createElement;
    const explanations = [];
    for (const item of failure.messages ?? []) {
      const template = t(item.key);
      if (!template.trim() || template === item.key) continue;
      explanations.push(h(
        React.Fragment,
        { key: explanations.length },
        explanations.length ? t("error.separator") : null,
        withCode(React, template, item.params)
      ));
    }
    const raw = failure.diagnostic ?? (explanations.length ? void 0 : failure.error);
    return h(
      React.Fragment,
      null,
      explanations.length ? explanations : t("error.unknown"),
      raw ? h("code", { style: {
        display: "block",
        marginTop: 4,
        fontFamily: "var(--ds-font-family-code, monospace)",
        fontSize: 12,
        color: "var(--dsw-alias-label-secondary)",
        overflowWrap: "anywhere",
        whiteSpace: "pre-wrap"
      } }, raw) : null
    );
  }

  // src/client.ts
  window.__ModuleLoader__.load({
    id: "dsh-git-bash-on-win",
    factory(require2) {
      const ns = "dsh-git-bash-on-win";
      const React = require2("react");
      const { SettingsForm, SettingsValueField, Modal, Toast } = require2("@deepseek-ai/dsh-client-ui-primitives");
      function pathChange(text, snapshot) {
        if (!snapshot.writable && text === (snapshot.value?.gitBashPath ?? "")) return;
        if (!text.trim()) {
          if (snapshot.user && Object.hasOwn(snapshot.user, "gitBashPath")) return { op: "unset", path: ["gitBashPath"] };
        } else if (text !== snapshot.value?.gitBashPath) {
          return { op: "set", path: ["gitBashPath"], value: text };
        }
      }
      function GitBashPage({ t, shellForm, useShellForm }) {
        const snapshot = useShellForm((s) => s);
        const [draft, setDraft] = React.useState();
        const [busy, setBusy] = React.useState(false);
        const [notice, setNotice] = React.useState();
        const mounted = React.useRef(true);
        React.useEffect(() => {
          mounted.current = true;
          return () => {
            mounted.current = false;
          };
        }, []);
        const locked = React.useRef(false);
        const inputId = React.useId();
        const value = draft?.text ?? snapshot.value?.gitBashPath ?? "";
        const disabled = busy || snapshot.status !== "ready";
        async function saveAndRebuild() {
          if (locked.current) return;
          locked.current = true;
          setBusy(true);
          setNotice(void 0);
          let failureKey = "save.failed";
          try {
            const latest = shellForm.getSnapshot();
            if (latest.status !== "ready") return;
            const text = draft?.text ?? latest.value?.gitBashPath ?? "";
            const change = pathChange(text, latest);
            if (change) {
              if (!latest.writable) return;
              if (!await shellForm.mutate([change], draft ? draft.revision : latest.revision)) {
                const confirmed = shellForm.getSnapshot();
                if (mounted.current) {
                  if (confirmed.status === "ready") setDraft({ text, revision: confirmed.revision });
                  setNotice(confirmed.status === "ready" ? { key: "save.review", path: confirmed.value?.gitBashPath } : { key: "save.failed" });
                }
                return;
              }
            }
            if (mounted.current) setDraft(void 0);
            failureKey = change ? "rebuild.failedAfterSave" : "rebuild.failed";
            const response = await fetch("api/git-bash-on-win/rebuild", { method: "POST", redirect: "error" });
            const result = response.ok ? { key: "rebuild.ok" } : { key: failureKey, reason: await readFailure(response) };
            if (mounted.current) setNotice(result);
          } catch (error) {
            if (mounted.current) setNotice({ key: failureKey, reason: asFailure(error) });
          } finally {
            locked.current = false;
            if (mounted.current) setBusy(false);
          }
        }
        const h = React.createElement;
        const dismiss = () => setNotice((current) => current === notice ? void 0 : current);
        return h(
          React.Fragment,
          null,
          h(SettingsForm, {
            // Rebuilding a saved path is an action even when the settings document is clean or read-only.
            state: {
              available: true,
              writable: true,
              dirty: !disabled && (snapshot.writable || !pathChange(value, snapshot)),
              invalid: false,
              saving: busy,
              failed: false
            },
            labels: {
              unavailable: t("form.unavailable"),
              readOnly: "",
              saveFailed: t("save.failed"),
              save: t("action.saveRebuild"),
              saving: t("action.rebuilding")
            },
            onSave: () => {
              void saveAndRebuild();
            },
            onDiscard() {
            },
            children: h(SettingsValueField, {
              id: inputId,
              label: t("path.label"),
              placeholder: t("path.placeholder"),
              hint: t("path.hint"),
              text: value,
              disabled: disabled || !snapshot.writable,
              overridden: false,
              overriddenLabel: "",
              resetLabel: "",
              onReset() {
              },
              invalid: false,
              invalidLabel: "",
              onEdit(text) {
                setDraft((previous) => ({ text, revision: previous ? previous.revision : snapshot.revision }));
              }
            })
          }),
          notice?.key === "rebuild.ok" ? h(Toast, { tone: "success", text: t(notice.key), onDone: dismiss }) : notice && h(
            Modal,
            { open: true, title: t(notice.key), closeLabel: t("close"), onClose: dismiss },
            notice.key === "save.review" ? notice.path?.trim() ? withCode(React, t("save.reviewDetail"), { path: notice.path }) : t("save.reviewEmpty") : notice.reason ? renderFailure(React, t, notice.reason) : t("form.unavailable")
          )
        );
      }
      return {
        inject: ["slots", "configForms", "settingsSchema", "locale"],
        apply(ctx) {
          ctx.effect(() => ctx.locale.register(ns, { en: en_default.messages, zh: zh_default.messages }), "locale dictionaries");
          const mirror = ctx.configForms.describe();
          const form = ctx.configForms.get("pwsh-sandbox");
          ctx.slots.inject("plugins.bundle.config", () => {
            let remove;
            const sync = () => {
              const shell = mirror.getSnapshot().view?.namespaces.find((row) => row.ns === "pwsh-sandbox");
              let supported = false;
              if (shell) {
                try {
                  supported = !!ctx.settingsSchema.rehydrate(shell.schema).dict?.gitBashPath;
                } catch {
                }
              }
              if (supported) {
                remove ??= ctx.slots.register({
                  name: "plugins.bundle.config",
                  key: ns,
                  locale: ns,
                  inject: () => ({ shellForm: form, hooks: { shellForm: form } })
                }, GitBashPage);
              } else {
                remove?.();
                remove = void 0;
              }
            };
            sync();
            const unsubscribe = mirror.subscribe(sync);
            return () => {
              unsubscribe();
              remove?.();
            };
          });
        }
      };
    }
  });
})();
