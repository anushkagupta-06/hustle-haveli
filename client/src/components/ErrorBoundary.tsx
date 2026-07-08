// components/ErrorBoundary.tsx
"use client";

import React from "react";

export default class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: any }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, info: any) {
    console.error("ERROR BOUNDARY CAUGHT:", error);
    console.error(info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <pre style={{ color: "red" }}>
          {String(this.state.error)}
        </pre>
      );
    }

    return this.props.children;
  }
}