<script>
  const pipelineSteps = [
    {
      step: '01',
      title: 'Plugin Call',
      code: 'Db.query()',
      detail: 'Invoked from a sandboxed WASM, Lua, or Rhai plugin.',
    },
    {
      step: '02',
      title: 'Capability Check',
      code: 'db::query',
      detail: 'Kernel verifies the plugin declared the required capability.',
    },
    {
      step: '03',
      title: 'Tenant Scope',
      code: 'org_id',
      detail: "Query is scoped to the caller's organization automatically.",
    },
    {
      step: '04',
      title: 'SurrealDB',
      code: 'execute',
      detail: 'Kernel runs the vetted query directly against SurrealDB.',
    },
    {
      step: '05',
      title: 'Safe Return',
      code: 'Result<T>',
      detail: 'Serialized result returns across the sandbox boundary.',
    },
  ]

  const stackLayers = [
    {
      layer: 'Kernel & CLI',
      items: ['Rust', 'Axum', 'Tokio'],
      desc: 'Single-binary server, CLI, lifecycle, and capability enforcement.',
    },
    {
      layer: 'Plugin Runtime',
      items: ['Extism (WASM)', 'Lua (Luau)', 'Rhai'],
      desc: 'Cross-language sandboxed execution with zero direct I/O.',
    },
    {
      layer: 'Database',
      items: ['SurrealDB'],
      desc: 'Multi-model storage scoped per organization by the kernel.',
    },
    {
      layer: 'Object Storage',
      items: ['Garage (S3)', 'Local Disk'],
      desc: 'Pluggable file and asset persistence behind storage capabilities.',
    },
    {
      layer: 'Frontend',
      items: ['SvelteKit', 'TypeScript'],
      desc: 'Renders plugin XML page definitions with built-in UI components.',
    },
  ]

  const concepts = [
    {
      term: 'Kernel',
      badge: 'Core',
      meaning:
        'The Rust server and WebAssembly runtime. Handles plugin lifecycle, routing, capability enforcement, and database access.',
    },
    {
      term: 'Plugin',
      badge: 'Extensible',
      meaning:
        'A unit of functionality written in Rust, Python, Go, TypeScript, or any language targeting WASM, as well as Lua or Rhai.',
    },
    {
      term: 'Facet',
      badge: 'Built-in',
      meaning:
        'A core module built into the kernel (auth, tenancy, scheduler, cache, audit log) so plugins never reimplement them.',
    },
    {
      term: 'Bridge',
      badge: 'bridges/',
      meaning:
        'A first-party integration with a third-party service (Stripe, Paystack, Resend, Mayan EDMS, S3, and more).',
    },
    {
      term: 'Capability',
      badge: 'Permission',
      meaning:
        'A named permission a plugin must declare before the kernel lets it act.',
    },
    {
      term: 'DSL',
      badge: 'XML UI',
      meaning:
        'The XML page definition language that plugins use to describe their UI without writing frontend code.',
    },
  ]
</script>

<div class="aether-sections">
  <section id="how-a-plugin-call-works" class="section-block">
    <div class="section-head">
      <span class="section-eyebrow">Execution Flow</span>
      <h2>How a plugin call works</h2>
      <p class="section-lead">
        Plugins never touch the database, filesystem, or network directly. Every call passes through the Rust kernel.
      </p>
    </div>

    <div class="pipeline" role="list" aria-label="Plugin call execution pipeline">
      {#each pipelineSteps as item, idx}
        <div class="pipeline-step" role="listitem">
          <div class="step-top">
            <span class="step-num">{item.step}</span>
            <code class="step-code">{item.code}</code>
          </div>
          <div class="step-title">{item.title}</div>
          <p class="step-detail">{item.detail}</p>
          {#if idx < pipelineSteps.length - 1}
            <span class="step-connector" aria-hidden="true">→</span>
          {/if}
        </div>
      {/each}
    </div>
  </section>

  <section id="architecture-and-stack" class="section-block">
    <div class="section-head">
      <span class="section-eyebrow">Technology</span>
      <h2>Architecture &amp; Stack</h2>
      <p class="section-lead">
        A compiled Rust core paired with sandboxed runtimes, SurrealDB, and a SvelteKit interface.
      </p>
    </div>

    <div class="stack-grid">
      {#each stackLayers as row}
        <div class="stack-card">
          <div class="stack-layer">{row.layer}</div>
          <div class="stack-chips">
            {#each row.items as tech}
              <span class="tech-chip">{tech}</span>
            {/each}
          </div>
          <p class="stack-desc">{row.desc}</p>
        </div>
      {/each}
    </div>
  </section>

  <section id="core-concepts" class="section-block">
    <div class="section-head">
      <span class="section-eyebrow">Glossary</span>
      <h2>Core Concepts</h2>
      <p class="section-lead">
        The six building blocks that define how Aether isolates and composes business applications.
      </p>
    </div>

    <div class="concepts-grid">
      {#each concepts as item}
        <div class="concept-card">
          <div class="concept-header">
            <span class="concept-term">{item.term}</span>
            <span class="concept-badge">{item.badge}</span>
          </div>
          <p class="concept-meaning">{item.meaning}</p>
        </div>
      {/each}
    </div>
  </section>
</div>

<style>
  .aether-sections {
    display: flex;
    flex-direction: column;
    gap: 4.5rem;
    margin-top: 2rem;
  }

  .section-block {
    scroll-margin-top: 5rem;
  }

  .section-head {
    margin-bottom: 1.75rem;
  }

  .section-eyebrow {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #2b8cf0;
    margin-bottom: 0.4rem;
  }

  :global(.dark) .section-eyebrow {
    color: #4aa8ff;
  }

  .section-head h2 {
    margin: 0;
    padding: 0;
    border: none;
    font-size: 1.75rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #18181b;
  }

  :global(.dark) .section-head h2 {
    color: #f4f4f5;
  }

  .section-lead {
    margin: 0.5rem 0 0;
    font-size: 1rem;
    color: #52525b;
    max-width: 62ch;
    line-height: 1.6;
  }

  :global(.dark) .section-lead {
    color: #a1a1aa;
  }

  /* Pipeline */
  .pipeline {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1rem;
  }

  @media (max-width: 1024px) {
    .pipeline {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .pipeline {
      grid-template-columns: 1fr;
    }
  }

  .pipeline-step {
    position: relative;
    padding: 1.15rem 1.1rem;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(43, 140, 240, 0.16);
    box-shadow: 0 2px 10px -4px rgba(27, 42, 74, 0.06);
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .pipeline-step:hover {
    transform: translateY(-2px);
    border-color: rgba(43, 140, 240, 0.42);
    box-shadow: 0 12px 24px -12px rgba(43, 140, 240, 0.24);
  }

  :global(.dark) .pipeline-step {
    background: rgba(27, 42, 74, 0.24);
    border-color: rgba(74, 168, 255, 0.18);
    box-shadow: 0 4px 16px -6px rgba(0, 0, 0, 0.35);
  }

  :global(.dark) .pipeline-step:hover {
    border-color: rgba(74, 168, 255, 0.45);
  }

  .step-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
  }

  .step-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    color: #ffffff;
    background: linear-gradient(135deg, #4aa8ff, #1d6fd8);
  }

  .step-code {
    font-family: var(--svp-code-font, ui-monospace, monospace);
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.18rem 0.5rem;
    border-radius: 6px;
    color: #1d6fd8;
    background: rgba(43, 140, 240, 0.1);
  }

  :global(.dark) .step-code {
    color: #7cc4ff;
    background: rgba(74, 168, 255, 0.14);
  }

  .step-title {
    font-size: 0.95rem;
    font-weight: 700;
    color: #18181b;
    margin-bottom: 0.35rem;
  }

  :global(.dark) .step-title {
    color: #f4f4f5;
  }

  .step-detail {
    margin: 0;
    font-size: 0.84rem;
    line-height: 1.5;
    color: #52525b;
  }

  :global(.dark) .step-detail {
    color: #a1a1aa;
  }

  .step-connector {
    position: absolute;
    right: -0.78rem;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.95rem;
    font-weight: 700;
    color: #4aa8ff;
    z-index: 2;
    pointer-events: none;
  }

  @media (max-width: 1024px) {
    .step-connector {
      display: none;
    }
  }

  /* Stack */
  .stack-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  @media (max-width: 900px) {
    .stack-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 600px) {
    .stack-grid {
      grid-template-columns: 1fr;
    }
  }

  .stack-card {
    padding: 1.25rem;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(0, 0, 0, 0.07);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    transition: border-color 0.2s ease, transform 0.2s ease;
  }

  .stack-card:hover {
    transform: translateY(-2px);
    border-color: rgba(43, 140, 240, 0.38);
  }

  :global(.dark) .stack-card {
    background: rgba(31, 31, 35, 0.82);
    border-color: rgba(255, 255, 255, 0.09);
  }

  :global(.dark) .stack-card:hover {
    border-color: rgba(74, 168, 255, 0.4);
  }

  .stack-layer {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #2b8cf0;
  }

  :global(.dark) .stack-layer {
    color: #4aa8ff;
  }

  .stack-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .tech-chip {
    font-size: 0.82rem;
    font-weight: 600;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    background: rgba(43, 140, 240, 0.09);
    color: #1b2a4a;
    border: 1px solid rgba(43, 140, 240, 0.2);
  }

  :global(.dark) .tech-chip {
    background: rgba(74, 168, 255, 0.14);
    color: #e4f1ff;
    border-color: rgba(74, 168, 255, 0.26);
  }

  .stack-desc {
    margin: 0;
    font-size: 0.86rem;
    line-height: 1.55;
    color: #52525b;
  }

  :global(.dark) .stack-desc {
    color: #a1a1aa;
  }

  /* Concepts */
  .concepts-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  @media (max-width: 900px) {
    .concepts-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 600px) {
    .concepts-grid {
      grid-template-columns: 1fr;
    }
  }

  .concept-card {
    padding: 1.25rem;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.85);
    border: 1px solid rgba(0, 0, 0, 0.07);
    border-top: 3px solid #2b8cf0;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .concept-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 24px -12px rgba(43, 140, 240, 0.2);
  }

  :global(.dark) .concept-card {
    background: rgba(31, 31, 35, 0.82);
    border-color: rgba(255, 255, 255, 0.09);
    border-top-color: #4aa8ff;
  }

  .concept-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.6rem;
  }

  .concept-term {
    font-size: 1.05rem;
    font-weight: 700;
    color: #18181b;
  }

  :global(.dark) .concept-term {
    color: #f4f4f5;
  }

  .concept-badge {
    font-size: 0.72rem;
    font-weight: 600;
    padding: 0.16rem 0.55rem;
    border-radius: 999px;
    color: #2b8cf0;
    background: rgba(43, 140, 240, 0.1);
  }

  :global(.dark) .concept-badge {
    color: #4aa8ff;
    background: rgba(74, 168, 255, 0.14);
  }

  .concept-meaning {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.6;
    color: #52525b;
  }

  :global(.dark) .concept-meaning {
    color: #a1a1aa;
  }
</style>
