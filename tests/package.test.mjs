import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  useToast,
  useConfirm,
  Status,
  Position,
  BtnColor,
} from "../dist/index.mjs";

describe("hiinformer exports & enums", () => {
  it("exports expected functions and enums", () => {
    assert.equal(typeof useToast, "function");
    assert.equal(typeof useConfirm, "function");
    assert.equal(Status.Success, "success");
    assert.equal(Status.Danger, "danger");
    assert.equal(Position.TopCenter, "top-center");
    assert.equal(Position.BottomEnd, "bottom-end");
    assert.equal(BtnColor.PRIMARY, "primary");
    assert.equal(BtnColor.DANGER, "danger");
  });
});

describe("SSR safety", () => {
  it("does not throw when document is undefined", () => {
    const originalDocument = globalThis.document;
    // @ts-ignore
    delete globalThis.document;
    try {
      const toast = useToast();
      assert.equal(typeof toast.add, "function");
      const confirm = useConfirm();
      assert.equal(typeof confirm.use, "function");
    } finally {
      globalThis.document = originalDocument;
    }
  });
});

describe("DOM behavior with mock document", () => {
  it("injects styles and renders a toast element", () => {
    const inserted = [];
    const appendedHead = [];
    const mockStyleEl = { id: "", textContent: "" };
    const mockToastMain = {
      className: "toast-main toast-top-center",
      innerHTML: "",
      insertAdjacentHTML: (_pos, html) => inserted.push(html),
    };
    const mockBody = {
      insertAdjacentHTML: (_pos, html) => inserted.push(html),
    };
    let styleInjected = false;

    globalThis.document = {
      getElementById: (id) => {
        if (id === "hiinformer-styles") return styleInjected ? mockStyleEl : null;
        return null;
      },
      createElement: () => mockStyleEl,
      head: {
        appendChild: (el) => {
          styleInjected = true;
          appendedHead.push(el);
        },
      },
      querySelector: (selector) => {
        if (selector === ".toast-main") return null;
        if (selector === "body") return mockBody;
        if (selector === ".confirm-main") return null;
        return null;
      },
    };

    try {
      const toast = useToast();
      toast.add({
        status: Status.Success,
        title: "Saved",
        message: "Profile updated",
        position: Position.TopCenter,
        timeout: 0,
      });

      assert.equal(appendedHead.length, 1);
      assert.equal(mockStyleEl.id, "hiinformer-styles");
      assert.ok(mockStyleEl.textContent.includes(".toast-main.toast-top-center"));
      assert.equal(inserted.length, 1);
      assert.ok(inserted[0].includes("toast-top-center"));
      assert.ok(inserted[0].includes("Saved"));
      assert.ok(inserted[0].includes("Profile updated"));
      assert.ok(mockToastMain.className.includes("toast-top-center"));
    } finally {
      delete globalThis.document;
    }
  });
});
