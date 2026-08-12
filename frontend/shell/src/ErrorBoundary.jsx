import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(`[shell] ${this.props.label || "remote"} failed to load`, error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 24, color: "#b00020" }}>
          <strong>{this.props.label || "This micro-frontend"}</strong> failed to load. Is it running
          on <code>{this.props.devUrl}</code>?
        </div>
      );
    }
    return this.props.children;
  }
}
