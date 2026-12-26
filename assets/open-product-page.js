if (!customElements.get('open-product-page')) {
  customElements.define(
    'open-product-page',
    class OpenProductPage extends HTMLElement {
      connectedCallback() {
        if (this.ready) return;
        this.ready = true;
        this.variants = JSON.parse(this.querySelector('[data-variants]').textContent);
        this.options = [...this.querySelectorAll('[data-option]')];
        this.idInput = this.querySelector('[data-variant-id]');
        this.quantity = this.querySelector('[name="quantity"]');

        this.options.forEach((select) => select.addEventListener('change', () => this.updateVariant()));
        this.quantity.addEventListener('input', () => this.updateWhatsApp());
        this.querySelectorAll('[data-thumb]').forEach((thumb) => {
          thumb.addEventListener('click', () => this.showImage(thumb.dataset.thumb));
        });
        this.updateWhatsApp();
      }

      get variant() {
        if (!this.options.length) return this.variants[0];
        const chosen = this.options.map((select) => select.value);
        return this.variants.find((variant) => variant.options.every((value, i) => value === chosen[i]));
      }

      updateVariant() {
        const variant = this.variant;
        const button = this.querySelector('[data-add]');
        const available = Boolean(variant && variant.available);
        button.disabled = !available;
        button.textContent = available ? this.dataset.addText : this.dataset.soldOutText;
        this.idInput.disabled = !variant;

        if (variant) {
          this.idInput.value = variant.id;
          // Money formats may contain HTML, so the shop's own formatted price is set as HTML.
          this.querySelector('[data-price]').innerHTML = variant.price;
          const compare = this.querySelector('[data-compare]');
          compare.hidden = !variant.compare;
          compare.innerHTML = variant.compare || '';
          if (variant.image) this.showImage(variant.image);

          const url = new URL(window.location.href);
          url.searchParams.set('variant', variant.id);
          window.history.replaceState({}, '', url);
        }
        this.updateWhatsApp();
      }

      showImage(src) {
        const main = this.querySelector('[data-main-image]');
        if (!main) return;
        main.src = src;
        this.querySelectorAll('[data-thumb]').forEach((thumb) => {
          const active = thumb.dataset.thumb === src;
          thumb.setAttribute('aria-current', String(active));
          if (active) {
            main.alt = thumb.dataset.alt;
            main.width = thumb.dataset.width;
            main.height = thumb.dataset.height;
          }
        });
      }

      updateWhatsApp() {
        const link = this.querySelector('[data-whatsapp-link]');
        if (!link) return;
        const variant = this.variant;
        link.hidden = !variant;
        link.style.display = variant ? '' : 'none';
        if (!variant) return;
        const name = this.options.length
          ? `${this.dataset.productTitle} (${variant.title})`
          : this.dataset.productTitle;
        const message = [
          this.dataset.whatsappMessage,
          `${this.quantity.value || 1} x ${name}`,
          `${this.dataset.productUrl}?variant=${variant.id}`,
        ].join('\n');
        link.href = `https://wa.me/${this.dataset.whatsapp}?text=${encodeURIComponent(message)}`;
      }
    }
  );
}
