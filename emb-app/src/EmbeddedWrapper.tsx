import React from "react";
import ReactDOM from "react-dom/client";

import tailwindStyles from "./index.css?inline";
import {Home} from "./components/Home.tsx";

export class EmbeddedWrapper extends HTMLElement {
    static get observedAttributes() {
        return ["width", "height"];
    }
    private container: HTMLDivElement;
    private root: null | ReactDOM.Root = null;

    private styleTag: HTMLStyleElement;

    constructor() {
        super();
        const shadow = this.attachShadow({
            mode: "closed",
        });

        this.container = document.createElement("div");
        this.container.classList.add(
            "survey-wrapper",
            "flex",
            "h-full",
            "w-full",
            "flex-1",
            "justify-center",
        );
        this.styleTag = document.createElement("style");
        this.styleTag.textContent = `${tailwindStyles}`;

        shadow.appendChild(this.styleTag);
        shadow.appendChild(this.container);
    }

    attributeChangedCallback(name: string, oldValue: null | string, newValue: null | string) {
        console.log(name, oldValue, newValue);
        if (oldValue !== newValue) {
            this.renderReact();
        }
    }

    connectedCallback() {
        if (!this.root) {
            this.root = ReactDOM.createRoot(this.container);
        }
        this.renderReact();
    }

    disconnectedCallback() {
        if (this.root) {
            this.root.unmount();
            this.root = null;
        }
    }

    private renderReact() {
        const width = this.getAttribute("width");
        const height = this.getAttribute("height");

        if (this.root) {
            this.root.render(
                <React.StrictMode>
                    <Home
                        height={height ?? "100%"}
                        isEmbeddedMode={true}
                        width={width ?? "100%"}
                    />
                </React.StrictMode>,
            );
        }
    }
}
