import React from "react";
import { render } from "@testing-library/react";
import { Typography } from "./Typography.component";
import "@testing-library/jest-dom";

describe("Typography component", () => {
  it("should render with the correct text", () => {
    const text = "Hello, World!";

    // Render as usual
    const { getByText } = render(<Typography>{text}</Typography>);

    // Assert
    expect(getByText(text)).toBeInTheDocument();
  });

  it("should pass MUI Typography props correctly", () => {
    const variant = "h1";

    // Render the component
    const { getByText } = render(
      <Typography variant={variant}>Test Heading</Typography>
    );

    const renderedText = getByText("Test Heading");
    expect(renderedText.tagName).toBe("H1"); // Assert the tag based on variant prop
  });
});
