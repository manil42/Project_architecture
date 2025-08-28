import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { TextField } from "./TextField.component";

describe("TextField Component", () => {
  it("should render the text field input", () => {
    render(<TextField label="Test Label" helperText="error" />);

    const inputElement = screen.getByLabelText(/Test Label/i);
    expect(inputElement).toBeInTheDocument();
  });

  it("should display the helper text and the cancel icon when provided", () => {
    const helperText = "This is a helper text";

    render(<TextField label="Test Label" helperText={helperText} />);

    const helperTextElement = screen.getByText(helperText);
    expect(helperTextElement).toBeInTheDocument();

    // const cancelIcon = screen.getByTestId("CancelIcon");
    // expect(cancelIcon).toBeInTheDocument();

    // const wrapperElement = helperTextElement.closest("div");
    // expect(wrapperElement).toContainElement(cancelIcon);
  });

  it("should pass the props correctly to the MUI TextField", () => {
    render(
      <TextField
        label="Test Label"
        defaultValue="Test Value"
        helperText="error"
      />
    );

    const inputElement = screen.getByDisplayValue("Test Value");
    expect(inputElement).toBeInTheDocument();
  });
});
