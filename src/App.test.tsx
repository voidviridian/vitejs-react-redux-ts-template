import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the heading", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /get started/i })).toBeInTheDocument();
  });

  it("renders the description text", () => {
    render(<App />);
    expect(screen.getByText(/Edit/)).toBeInTheDocument();
    expect(screen.getByText(/src\/App\.tsx/)).toBeInTheDocument();
    expect(screen.getByText(/HMR/)).toBeInTheDocument();
  });

  it("renders the counter button with initial count of 0", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: /count is 0/i });
    expect(button).toBeInTheDocument();
  });

  it("increments count when button is clicked", async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole("button", { name: /count is 0/i });

    await user.click(button);
    expect(screen.getByRole("button", { name: /count is 1/i })).toBeInTheDocument();

    await user.click(button);
    await user.click(button);
    expect(screen.getByRole("button", { name: /count is 3/i })).toBeInTheDocument();
  });
});
