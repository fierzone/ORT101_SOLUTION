import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TaskForm } from "./TaskForm";

describe("TaskForm", () => {
  it("shows 'Title is required' and does not submit when title is empty", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<TaskForm submitLabel="Add Task" onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Title is required");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("trims input values, submits them, and resets the form", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<TaskForm submitLabel="Add Task" onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText("Title"), {
      target: { value: "  Write unit tests  " },
    });
    fireEvent.change(screen.getByLabelText("Assignee"), {
      target: { value: "  Alex  " },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        title: "Write unit tests",
        description: "",
        status: "todo",
        priority: "medium",
        assignee: "Alex",
      });
    });

    expect(screen.getByLabelText("Title")).toHaveValue("");
  });

  it("displays server error message when onSubmit rejects", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("Assignee must be 60 characters or fewer"));
    render(<TaskForm submitLabel="Add Task" onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText("Title"), {
      target: { value: "Valid title" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Add Task" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Assignee must be 60 characters or fewer"
    );
  });
});
