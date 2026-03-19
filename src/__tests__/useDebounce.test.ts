import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useDebounce } from "../hooks/useDebounce";

describe("useDebounce", () => {
  it("returns the initial value immediately", () => {
    const { result } = renderHook(() => useDebounce("initial", 500));
    expect(result.current).toBe("initial");
  });

  it("does not update before the delay", () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: "initial" } },
    );

    rerender({ value: "updated" });
    expect(result.current).toBe("initial");
  });

  it("updates the value after the delay", async () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: "initial" } },
    );

    rerender({ value: "updated" });
    expect(result.current).toBe("initial");

    await act(async () => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current).toBe("updated");
    vi.useRealTimers();
  });

  it("resets the timer if value changes before delay", async () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: "initial" } },
    );

    rerender({ value: "first" });

    await act(async () => {
      vi.advanceTimersByTime(300);
    });

    rerender({ value: "second" });

    await act(async () => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current).toBe("initial");

    await act(async () => {
      vi.advanceTimersByTime(200);
    });

    expect(result.current).toBe("second");
    vi.useRealTimers();
  });
});
