import { describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import Home from "./Home.vue";

vi.mock("../stores/user.ts", () => ({
  useUserStore: () => ({
    user: "holaa",
    getUser: vi.fn(),
  }),
}));

describe("Home", () => {
  it("renderiza el componente correctamente", () => {
    const wrapper = mount(Home);
    expect(wrapper.find("h1").text()).toBe("HOME");
  });

  it("incrementa el contador al hacer click", async () => {
    const wrapper = mount(Home);
    expect(wrapper.find("#counter").text()).toContain("Counter: 1");

    await wrapper.find("#counter-btn").trigger("click");
    expect(wrapper.find("#counter").text()).toContain("Counter: 2");
  });
});
