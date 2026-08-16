import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Navbar from "./Navbar";

describe("Navbar Component", () => {
  it("renders the logo and desktop navigation links", () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    // Logo check using queryAllByText to handle multiple matches or exact class check
    const logoElements = screen.getAllByText(/zMind/);
    expect(logoElements.length).toBeGreaterThan(0);

    // Desktop links
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Tracks")).toBeInTheDocument();
    expect(screen.getByText("Leaderboard")).toBeInTheDocument();
    expect(screen.getByText("Tokenomics")).toBeInTheDocument();
  });

  it("highlights the active link correctly", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Navbar />
      </MemoryRouter>
    );

    const dashboardLink = screen.getByText("Dashboard");
    expect(dashboardLink.className).toContain("bg-primary text-primary-foreground");
  });

  it("toggles the mobile menu on and off", () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const buttons = screen.getAllByRole("button");
    const menuButton = buttons.find(btn => btn.className.includes("md:hidden"));

    expect(menuButton).toBeDefined();

    // Mobile menu items should not be visible initially
    expect(screen.getAllByText("Dashboard")).toHaveLength(1);

    // Click to open
    if (menuButton) {
      fireEvent.click(menuButton);
    }

    // Now there should be 2 'Dashboard' links
    expect(screen.getAllByText("Dashboard")).toHaveLength(2);

    // Click again to close
    if (menuButton) {
      fireEvent.click(menuButton);
    }

    // After closing
    expect(screen.getAllByText("Dashboard")).toHaveLength(1);
  });

  it("tapping a mobile link closes the mobile menu", () => {
    render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );

    const buttons = screen.getAllByRole("button");
    const menuButton = buttons.find(btn => btn.className.includes("md:hidden"));

    // Open menu
    if (menuButton) {
      fireEvent.click(menuButton);
    }
    expect(screen.getAllByText("Dashboard")).toHaveLength(2);

    // Find the mobile link and click it
    const dashboardLinks = screen.getAllByText("Dashboard");
    const mobileDashboardLink = dashboardLinks.find(link => link.className.includes("rounded-lg") || link.className.includes("block px-4 py-3"));

    expect(mobileDashboardLink).toBeDefined();

    if (mobileDashboardLink) {
      fireEvent.click(mobileDashboardLink);
    }

    // Menu should be closed, back to 1 'Dashboard' link
    expect(screen.getAllByText("Dashboard")).toHaveLength(1);
  });
});
