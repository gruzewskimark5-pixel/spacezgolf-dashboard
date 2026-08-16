import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Lesson from "./Lesson";
import { describe, it, expect, vi } from "vitest";
import React from "react";

// Mock ResizeObserver
// @ts-expect-error: Mocking ResizeObserver for tests
global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

window.scrollTo = vi.fn();

// Mock useToast hook
vi.mock("@/hooks/use-toast", () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}));

describe("Lesson Component Security", () => {
  it("should have correct accept attribute for assignment file upload", async () => {
    // Render the component
    const { container } = render(<Lesson />);

    // Find the 'Practical Assignment' button in the sidebar.
    // It's a button element containing the text.
    const buttons = screen.getAllByRole('button');
    const assignmentButton = buttons.find(btn => btn.textContent?.includes("Practical Assignment"));

    if (assignmentButton) {
      fireEvent.click(assignmentButton);
    } else {
      throw new Error("Could not find assignment button in sidebar");
    }

    // Wait for the text 'Attach File (optional)' to appear
    await waitFor(() => {
      expect(screen.getByText("Attach File (optional)")).toBeInTheDocument();
    });

    // Find the file input
    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).toBeInTheDocument();

    // Verify the accept attribute
    expect(fileInput).toHaveAttribute("accept", ".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.jpg,.jpeg,.png");
  });
});
