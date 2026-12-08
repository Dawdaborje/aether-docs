<script>
  const { children } = $props()
</script>

<!-- Leave this. Or you can add more content for your custom layout -->
{@render children?.()}

<style>
  :global(:root:root) {
    --docsearch-primary-color: #4aa8ff;
    --docsearch-logo-color: #4aa8ff;
    --docsearch-highlight-color: #2b8cf0;
    --docsearch-focus-color: #2b8cf0;
    --docsearch-soft-primary-color: rgb(74 168 255 / 12%);
    --docsearch-hit-highlight-color: rgb(74 168 255 / 14%);
    --docsearch-searchbox-shadow: inset 0 0 0 1px #4aa8ff;
  }

  :global(:root:root.dark),
  :global(:root:root[data-theme='dark']) {
    --docsearch-primary-color: #4aa8ff;
    --docsearch-logo-color: #4aa8ff;
    --docsearch-highlight-color: #4aa8ff;
    --docsearch-focus-color: #4aa8ff;
    --docsearch-soft-primary-color: rgb(74 168 255 / 16%);
    --docsearch-hit-highlight-color: rgb(74 168 255 / 20%);
  }

  /* Remove Sveltepress default rose/amber hero background blob */
  :global(.home-page::before),
  :global(.dark .home-page::before) {
    content: none !important;
    display: none !important;
    background: none !important;
  }

  /* Elevated blue-and-white hero logo card */
  :global(.hero-image img) {
    background: #ffffff;
    padding: 1.5rem;
    border-radius: 28px;
    border: 1px solid rgb(43 140 240 / 20%);
    box-shadow:
      0 20px 48px -14px rgb(43 140 240 / 22%),
      0 4px 12px -2px rgb(27 42 74 / 6%);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  }

  :global(.hero-image img:hover) {
    transform: translateY(-4px);
    box-shadow:
      0 26px 56px -14px rgb(43 140 240 / 30%),
      0 6px 16px -2px rgb(27 42 74 / 8%);
  }

  :global(.dark .hero-image img) {
    background: rgb(27 42 74 / 55%);
    border-color: rgb(74 168 255 / 28%);
    box-shadow:
      0 24px 56px -14px rgb(0 0 0 / 60%),
      0 0 36px -8px rgb(74 168 255 / 22%);
  }

  /* Blue theme styling for feature card icons and dark-mode shadows */
  :global(.feature-item .icon) {
    color: #2b8cf0;
    background: rgb(43 140 240 / 8%);
    border-color: rgb(43 140 240 / 16%);
  }

  :global(.dark .feature-item .icon) {
    color: #4aa8ff;
    background: rgb(74 168 255 / 12%);
    border-color: rgb(74 168 255 / 22%);
  }

  :global(.dark .feature-item.spotlight) {
    box-shadow: 0 0 24px -6px rgb(74 168 255 / 14%) !important;
  }

  :global(.dark .feature-item.clickable:hover) {
    box-shadow:
      0 14px 28px -10px rgb(0 0 0 / 50%),
      0 0 24px -4px rgb(74 168 255 / 14%) !important;
  }
</style>
