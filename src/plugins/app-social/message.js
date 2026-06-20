/**
 * @copyright The Converse.js contributors
 * @license Mozilla Public License (MPLv2)
 */
import { api } from '@converse/headless';
import { CustomElement } from 'shared/components/element.js';
import { attrSignal } from 'shared/signals.js';
import tplMessage from './templates/message.js';

/**
 * Renders a single microblog post.
 *
 * Uses `attrSignal` so an edit to the post's body re-renders just this
 * component (the `SignalWatcher`-driven feed list passes each post down).
 */
export default class SocialMessage extends CustomElement {
    static get properties() {
        return {
            /** @type {import('@converse/headless').PubSubMessage} */
            model: { type: Object },
        };
    }

    initialize() {
        // Re-render this post when its display-affecting attributes change.
        this.listenTo(this.model, 'change:body', () => this.requestUpdate());
        this.listenTo(this.model, 'change:displayName', () => this.requestUpdate());
    }

    render() {
        return tplMessage(this);
    }

    /**
     * Expose the post's body as a signal for fine-grained binding in the
     * template (part of the signals reference adoption).
     * @returns {import('@lit-labs/signals').Signal.State<string>}
     */
    get bodySignal() {
        return attrSignal(this.model, 'body');
    }
}

api.elements.define('converse-social-message', SocialMessage);
