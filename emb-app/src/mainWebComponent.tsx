import { EmbeddedWrapper } from './EmbeddedWrapper';

if (!customElements.get('embedded-app')) {
    customElements.define('embedded-app', EmbeddedWrapper)
}
