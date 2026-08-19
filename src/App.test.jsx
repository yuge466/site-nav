// 路由跳转逻辑单元测试
// 覆盖：resolveSelectedKey 纯函数、根路径重定向、菜单点击跳转、未知路径重定向
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import App from "./App";
import { resolveSelectedKey } from "@/router";
import { pageConfigs } from "@/pages";
import { siteCategories } from "@/data/sites";

// 辅助组件：展示当前路由路径，便于断言跳转结果
function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location-display">{location.pathname}</div>;
}

// 用 MemoryRouter 包裹 App（无真实浏览器地址栏，initialEntries 指定起始路径）
function renderApp(initialPath = "/") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <App />
      <LocationDisplay />
    </MemoryRouter>,
  );
}

describe("resolveSelectedKey（菜单高亮解析）", () => {
  it("解析分类子路由 /sites/ai → cat:ai", () => {
    expect(resolveSelectedKey("/sites/ai")).toBe("cat:ai");
  });

  it("解析一级路由 /report → report", () => {
    expect(resolveSelectedKey("/report")).toBe("report");
  });

  it("未知路径返回 undefined（无高亮）", () => {
    expect(resolveSelectedKey("/unknown")).toBeUndefined();
  });
});

describe("根路径重定向", () => {
  it("访问 / 自动重定向到第一个网站分类", async () => {
    renderApp("/");
    const firstCategory = pageConfigs[0].children[0];
    // 等待重定向完成后，路径为第一个分类的 path
    expect(await screen.findByTestId("location-display")).toHaveTextContent(
      firstCategory.path,
    );
    // 页面应渲染第一个分类的标题
    expect(
      await screen.findByRole("heading", { name: firstCategory.label }),
    ).toBeInTheDocument();
  });
});

describe("菜单点击路由跳转", () => {
  it("点击分类子菜单跳转到对应分类路径", async () => {
    renderApp("/");
    const category = siteCategories.find((c) => c.key === "translate");

    await userEvent.click(
      await screen.findByRole("menuitem", { name: category.label }),
    );

    // URL 变为 /sites/translate
    expect(await screen.findByTestId("location-display")).toHaveTextContent(
      `/sites/${category.key}`,
    );
    // 页面展示该分类下的网站
    expect(
      await screen.findByRole("heading", { name: category.label }),
    ).toBeInTheDocument();
  });

  it("点击一级菜单跳转到 /report", async () => {
    renderApp("/");

    // 注意：带图标的一级菜单项 accessible name 会包含图标 aria-label，用正则匹配
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /报表设计/ }),
    );

    expect(await screen.findByTestId("location-display")).toHaveTextContent(
      "/report",
    );
    expect(
      await screen.findByRole("heading", { name: "报表设计" }),
    ).toBeInTheDocument();
  });
});

describe("直接访问与未知路径", () => {
  it("直接访问 /report 正常渲染报表页", async () => {
    renderApp("/report");

    expect(await screen.findByTestId("location-display")).toHaveTextContent(
      "/report",
    );
    expect(
      await screen.findByRole("heading", { name: "报表设计" }),
    ).toBeInTheDocument();
  });

  it("未知路径重定向到第一个分类", async () => {
    renderApp("/no-such-page");
    const firstCategory = pageConfigs[0].children[0];

    expect(await screen.findByTestId("location-display")).toHaveTextContent(
      firstCategory.path,
    );
  });
});
