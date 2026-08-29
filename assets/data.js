/* Results from the paper. Edit here; the page rebuilds itself from these arrays. */

/* Table 1 — Embedder retrieval quality.
   inDomain: top-5 accuracy over the 178-query legal benchmark (§3.1)
   mteb:     nDCG@5 on the Uzbek MTEB subset (127 queries / 1,263 candidates) */
const EMBEDDERS = [
  { name: 'gemini-embedding-001',        note: '3072d',  open: false, inDomain: 0.961, mteb: 0.906 },
  { name: 'gemini-embedding-2',          note: '3072d',  open: false, inDomain: 0.938, mteb: 0.900 },
  { name: 'UTE-1',                       note: 'ours',   open: true,  inDomain: 0.916, mteb: 0.863, ours: true },
  { name: 'Qwen3-Embedding-4B',                          open: true,  inDomain: 0.893, mteb: 0.795 },
  { name: 'arctic-embed-l-v2.0',         note: 'UTE-1 base', open: true, inDomain: 0.876, mteb: 0.850, base: true },
  { name: 'multilingual-e5-large',                       open: true,  inDomain: 0.832, mteb: 0.763 },
  { name: 'multilingual-e5-large-inst.',                 open: true,  inDomain: 0.815, mteb: 0.811 },
  { name: 'jina-embeddings-v5-small',                    open: true,  inDomain: 0.803, mteb: 0.777 },
  { name: 'multilingual-e5-base',                        open: true,  inDomain: 0.753, mteb: 0.718 },
  { name: 'Qwen3-Embedding-0.6B',                        open: true,  inDomain: 0.685, mteb: 0.743 },
  { name: 'harrier-oss-v1-0.6b',                         open: true,  inDomain: 0.635, mteb: 0.758 },
  { name: 'harrier-oss-v1-270m',                         open: true,  inDomain: 0.612, mteb: 0.756 },
  { name: 'geevec-embeddings-1.0-lite',                  open: true,  inDomain: 0.528, mteb: 0.506 },
  { name: 'embeddinggemma-300m',                         open: true,  inDomain: 0.489, mteb: 0.695 }
];

/* Table 2 — End-to-end QA quality over all 504 items, scored by the
   family-independent judge meta/muse-spark-1.1 (§3.3). */
const GENERATORS = [
  { name: 'gemini-3-flash',        open: false,  retriever: 'gemini-001', overall: 0.850, compl: 0.831, ctx: 0.889, halluc: 0.772, legal: 0.907 },
  { name: 'claude-sonnet-4-6',     open: false,  retriever: 'gemini-001', overall: 0.839, compl: 0.758, ctx: 0.875, halluc: 0.869, legal: 0.853 },
  { name: 'gemini-3.1-flash-lite', open: false,  retriever: 'gemini-001', overall: 0.817, compl: 0.653, ctx: 0.885, halluc: 0.911, legal: 0.821 },
  { name: 'gpt-5.4',               open: false,  retriever: 'gemini-001', overall: 0.809, compl: 0.659, ctx: 0.815, halluc: 0.990, legal: 0.772 },
  { name: 'gemma-4-31b-it',        open: true,   retriever: 'gemini-001', overall: 0.803, compl: 0.679, ctx: 0.849, halluc: 0.899, legal: 0.786 },
  { name: 'gemma-4-31b-it',        open: true,   retriever: 'UTE-1',      overall: 0.724, compl: 0.534, ctx: 0.788, halluc: 0.879, legal: 0.694 },
  { name: 'qwen3.6-35b-a3b',       open: true,   retriever: 'gemini-001', overall: 0.721, compl: 0.661, ctx: 0.774, halluc: 0.687, legal: 0.762 },
  { name: 'qwen3.6-35b-a3b',       open: true,   retriever: 'UTE-1',      overall: 0.671, compl: 0.563, ctx: 0.728, halluc: 0.710, legal: 0.681 },
  { name: 'gemma-4-26b-a4b-it',    open: true,   retriever: 'gemini-001', overall: 0.665, compl: 0.520, ctx: 0.687, halluc: 0.810, legal: 0.643 },
  { name: 'grok-4.3',              open: false,  retriever: 'gemini-001', overall: 0.593, compl: 0.333, ctx: 0.635, halluc: 0.929, legal: 0.476 },
  { name: 'gemma-4-26b-a4b-it',    open: true,   retriever: 'UTE-1',      overall: 0.570, compl: 0.397, ctx: 0.589, halluc: 0.784, legal: 0.510 }
];
