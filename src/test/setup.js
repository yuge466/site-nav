// Vitest 全局测试初始化
import "@testing-library/jest-dom"; // 扩展 expect 的 DOM 断言（toBeInTheDocument 等）

// 适配 antd：jsdom 缺少 matchMedia，antd 组件挂载时会调用
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

// 适配 antd：jsdom 缺少 ResizeObserver（antd v6 的响应式布局会用到）
if (!window.ResizeObserver) {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

// 适配 antd：jsdom 缺少 getComputedStyle 的个别 API，返回基础样式
if (!window.getComputedStyle) {
  window.getComputedStyle = () => ({});
}
