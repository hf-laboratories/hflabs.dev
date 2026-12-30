export type ArchLayerId = 'surfaces' | 'orchestration' | 'libraries' | 'foundation';

export interface ArchNode {
  id: string;
  name: string;
  shortName?: string;
  layer: ArchLayerId;
  kind: 'product' | 'library' | 'foundation';
  stackId?: string;
  stackLabel?: string;
  color: string;
  role: string;
  path?: string;
  consumers?: string;
  submodules?: string[];
  capabilities: string[];
  integrations: string[];
  dependsOn: string[];
  productUrl?: string;
  releaseUrl?: string;
  releaseLabel?: string;
}

export interface StackDiagramGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  color: string;
  sharedFoundations: string[];
  productIds: string[];
}

export const ARCH_LAYERS: Array<{ id: ArchLayerId; number: string; title: string; subtitle: string }> = [
  {
    id: 'surfaces',
    number: '01',
    title: 'Desktop, Web & Agent Surfaces',
    subtitle: 'User-facing applications, REST servers, MCP hosts, and CLI/packaging utilities'
  },
  {
    id: 'orchestration',
    number: '02',
    title: 'Orchestration & Routing Layer',
    subtitle: 'Execution directors, grounded prompt proxies, SQL offload bridges, cluster ops, and UI shells'
  },
  {
    id: 'libraries',
    number: '03',
    title: 'Domain Libraries',
    subtitle: 'GraphRAG, Horizon reasoning, SwarmIntelligence, Level Zero LLM, AutoML, Models, and ONNX'
  },
  {
    id: 'foundation',
    number: '04',
    title: 'Hardware & Runtime Foundation',
    subtitle: 'Native GPU/IPU bindings, tile mapping, RDMA networking, accelerator runtime, and Core'
  }
];

export const STACK_GROUPS: StackDiagramGroup[] = [
  {
    id: 'local-llm-reasoning',
    number: '01',
    title: 'Local LLM, Reasoning & Knowledge',
    subtitle: 'GraphRAG retrieval, Intel Level Zero LLM serving, Horizon grounding, and edge feasibility',
    color: '#38bdf8',
    sharedFoundations: ['Core', 'Models', 'LevelZero.NET', 'ONNX', 'Canvas*'],
    productIds: [
      'hypertensor-graphrag',
      'l0llm-assimilant',
      'l0llm',
      'l0llm-edge-feasibility',
      'l0llm-setup',
      'horizon-demonstrator'
    ]
  },
  {
    id: 'optimization-automl',
    number: '02',
    title: 'Optimization, AutoML & Benchmarking',
    subtitle: 'Swarm metaheuristic training on CEC suites, visual node-canvas AutoML, and streaming benchmarks',
    color: '#06b6d4',
    sharedFoundations: ['Core', 'Models', 'HFLabs.SwarmIntelligence', 'LevelZero.NET', 'ONNX', 'Canvas*'],
    productIds: [
      'hyperswarm-suite',
      'automl-app',
      'neural-state-stream'
    ]
  },
  {
    id: 'agentic-orchestration',
    number: '03',
    title: 'Agentic Engineering & Workflow Orchestration',
    subtitle: 'Conversational planning, evidence-grounded execution routing, and multi-stage workflow templates',
    color: '#818cf8',
    sharedFoundations: ['Core', 'Models', 'Canvas*'],
    productIds: [
      'swarmdev',
      'workflow-circuit'
    ]
  },
  {
    id: 'cluster-hardware-data',
    number: '04',
    title: 'Cluster, Hardware & Accelerated Data Services',
    subtitle: 'Cluster administration, SQL Server / PostgreSQL IPU bridges, and native C/C++ ABI generation',
    color: '#f43f5e',
    sharedFoundations: ['Core', 'TileMapping', 'LevelZero.NET', 'Networking.RDMA', 'Canvas*'],
    productIds: [
      'cluster-management',
      'query-accel',
      'abigen-desktop'
    ]
  },
  {
    id: 'web-gateway-platform',
    number: '05',
    title: 'Web & Gateway Platform',
    subtitle: 'Client-facing REST/API routing across ML and swarm libraries, shared WebUI components, and manifests',
    color: '#a855f7',
    sharedFoundations: ['Core', 'Models', 'HFLabs.SwarmIntelligence'],
    productIds: [
      'web-gateway',
      'webui-core',
      'web-root'
    ]
  },
  {
    id: 'developer-workspace-lifecycle',
    number: '06',
    title: 'Developer Workspace & Lifecycle Utilities',
    subtitle: 'Repository management, launch control, startup acceleration persistence, and packaging utilities',
    color: '#f59e0b',
    sharedFoundations: ['Core', 'Canvas*'],
    productIds: [
      'codebase-management',
      'launch-control',
      'startup-acceleration',
      'installer',
      'updater'
    ]
  }
];

export const ARCH_NODES: ArchNode[] = [
  // =========================================================================
  // LAYER 01: DESKTOP, WEB & AGENT SURFACES
  // =========================================================================
  {
    id: 'hypertensor-graphrag',
    name: 'HypertensorGraphRAG',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'local-llm-reasoning',
    stackLabel: '01 Local LLM & Knowledge',
    color: '#38bdf8',
    role: 'Retrieves and reasons over graphs across desktop (HFLabs.GraphRAG.App), REST (HFLabs.GraphRAG.Server), and agent (MCPHost) interfaces.',
    path: 'src/HFLabs/Products/HypertensorGraphRAG',
    submodules: ['HFLabs.GraphRAG.App', 'HFLabs.GraphRAG.Server', 'MCPHost', 'Enterprise/HighAssurance', 'Enterprise/Pro'],
    capabilities: ['Graph retrieval', 'Multi-hop reasoning', 'BESS reasoning', 'Desktop exploration', 'MCP integration & serving'],
    integrations: ['HFLabs.GraphRAG', 'GraphRAG.Core', 'ML.LLM.GraphRag', 'CanvasBundles/GraphRag'],
    dependsOn: ['lib-graphrag', 'orch-canvas'],
    productUrl: '/products/ht-graphrag'
  },
  {
    id: 'l0llm',
    name: 'L0Llm',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'local-llm-reasoning',
    stackLabel: '01 Local LLM & Knowledge',
    color: '#38bdf8',
    role: 'Executes local language models on Intel Level Zero devices with prompt prefill, speculative decoding, HTTP serving, and matrix benchmarks.',
    path: 'src/HFLabs/Products/L0Llm',
    submodules: ['Prefill & Decode Engine', 'OpenAI HTTP Server', 'benchmarks/run_matrix.py'],
    capabilities: ['Prompt prefill', 'Token generation', 'Speculative decoding', 'HTTP serving', 'Inference benchmarking'],
    integrations: ['LevelZero.NET', 'ML.LLM.LevelZero', 'Native kernel libraries'],
    dependsOn: ['lib-ml-llm-l0', 'found-levelzero'],
    productUrl: '/products/l0llm',
    releaseUrl: 'https://github.com/hf-laboratories/l0llm/releases/tag/v2.0.0',
    releaseLabel: 'Release v2.0.0'
  },
  {
    id: 'l0llm-edge-feasibility',
    name: 'L0Llm.EdgeFeasibility',
    shortName: 'EdgeFeasibility',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'local-llm-reasoning',
    stackLabel: '01 Local LLM & Knowledge',
    color: '#38bdf8',
    role: 'Evaluates local inference options for edge hardware including quantization export, LoRA training, vocabulary trimming, and bandwidth modeling.',
    path: 'src/HFLabs/Products/L0Llm.EdgeFeasibility',
    submodules: ['smoothquant_export.py', 'train_lora_3b.py', 'trim_vocab.py'],
    capabilities: ['Edge feasibility analysis', 'Experiment reporting', 'Memory scaling analysis', 'Bandwidth modeling', 'Kernel contract validation'],
    integrations: ['ML.LLM.LevelZero', 'LevelZero.NET'],
    dependsOn: ['lib-ml-llm-l0', 'found-levelzero'],
    productUrl: '/products/l0llm-edge-feasibility'
  },
  {
    id: 'l0llm-setup',
    name: 'L0Llm.Setup',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'local-llm-reasoning',
    stackLabel: '01 Local LLM & Knowledge',
    color: '#38bdf8',
    role: 'Guides installation and configuration of the local L0LLM runtime and GraphRAG model integration.',
    path: 'src/HFLabs/Products/L0Llm.Setup',
    submodules: ['Runtime Installer', 'Device Config Wizard'],
    capabilities: ['Runtime setup', 'Local configuration'],
    integrations: ['L0Llm', 'ML.LLM.GraphRag'],
    dependsOn: ['l0llm', 'lib-graphrag'],
    productUrl: '/products/l0llm-setup'
  },
  {
    id: 'horizon-demonstrator',
    name: 'HorizonDemonstrator',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'local-llm-reasoning',
    stackLabel: '01 Local LLM & Knowledge',
    color: '#38bdf8',
    role: 'Standalone demonstrator for the HFLabs.Horizon symbolic and horizon expansion reasoning library.',
    path: 'src/HFLabs/Products/HorizonDemonstrator',
    submodules: ['Example Runner', 'Reasoning Harness'],
    capabilities: ['Example execution', 'Reasoning demonstration'],
    integrations: ['HFLabs.Horizon'],
    dependsOn: ['lib-horizon'],
    productUrl: '/products/horizon-demonstrator'
  },
  {
    id: 'hyperswarm-suite',
    name: 'HyperSwarmOptimizationSuite',
    shortName: 'HyperSwarmSuite',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'optimization-automl',
    stackLabel: '02 Optimization & AutoML',
    color: '#06b6d4',
    role: 'Runs, trains, and compares swarm optimizers on benchmark suites including CEC tracks with Director validation and HyperCache export.',
    path: 'src/HFLabs/Products/HyperSwarmOptimizationSuite',
    submodules: ['SwarmAlgorithms.Product', 'BenchmarkRunner', 'DirectorValidationHarness', 'HyperCache Catalog'],
    capabilities: ['Optimization', 'Swarm training', 'CEC benchmarking', 'Run visualization', 'HyperCache export'],
    integrations: ['HFLabs.SwarmIntelligence', 'LevelZero.NET', 'Core'],
    dependsOn: ['lib-swarm', 'found-levelzero'],
    productUrl: '/products/hyperswarm'
  },
  {
    id: 'automl-app',
    name: 'AutoMLApp',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'optimization-automl',
    stackLabel: '02 Optimization & AutoML',
    color: '#06b6d4',
    role: 'Visual node-canvas workspace for designing tabular and swarm ML workflows, configuring pipelines, and evaluating models.',
    path: 'src/HFLabs/Products/AutoMLApp',
    submodules: ['CanvasBundles/Tabular', 'CanvasBundles/SwarmDev', 'Pipeline Evaluator'],
    capabilities: ['Canvas editing', 'Pipeline configuration', 'Model evaluation'],
    integrations: ['CanvasCore', 'CanvasExtensibility', 'CanvasWinForms', 'TabularAutoML', 'TabularAutoMLStrategies'],
    dependsOn: ['orch-canvas', 'lib-tabular'],
    productUrl: '/products/automlapp'
  },
  {
    id: 'neural-state-stream',
    name: 'NeuralStateStream.Benchmarks',
    shortName: 'NeuralStateStream',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'optimization-automl',
    stackLabel: '02 Optimization & AutoML',
    color: '#06b6d4',
    role: 'Benchmarks neural state streaming operations and throughput directly on top of Core.',
    path: 'src/HFLabs/Products/NeuralStateStream.Benchmarks',
    submodules: ['Stream Benchmark Suite'],
    capabilities: ['Benchmarking', 'Performance measurement'],
    integrations: ['Core'],
    dependsOn: ['found-core'],
    productUrl: '/products/neural-state-stream'
  },
  {
    id: 'workflow-circuit',
    name: 'WorkflowCircuit',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'agentic-orchestration',
    stackLabel: '03 Agentic & Workflows',
    color: '#818cf8',
    role: 'Composes and executes multi-stage connected workflows with WorkflowCircuit.Core, a desktop app, and reusable templates.',
    path: 'src/HFLabs/Products/WorkflowCircuit',
    submodules: ['WorkflowCircuit.Core', 'Desktop App', 'Workflow Templates'],
    capabilities: ['Workflow design', 'Stage execution', 'Template reuse'],
    integrations: ['CanvasCore', 'Core'],
    dependsOn: ['orch-canvas', 'found-core'],
    productUrl: '/products/workflow-circuit'
  },
  {
    id: 'abigen-desktop',
    name: 'Abigen.Desktop',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'cluster-hardware-data',
    stackLabel: '04 Cluster & Hardware Data',
    color: '#f43f5e',
    role: 'Desktop UI for native C/C++ binding configuration and verified C# ABI generation.',
    path: 'src/HFLabs/Products/Abigen.Desktop',
    submodules: ['Abigen.Core', 'CodeGen Engine', 'Verification Suite'],
    capabilities: ['ABI configuration', 'C/C++ binding generation'],
    integrations: ['Abigen.Core', 'CodeGen', 'Core'],
    dependsOn: ['found-levelzero', 'found-core'],
    productUrl: '/products/abigen'
  },
  {
    id: 'web-gateway',
    name: 'WebGateway',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'web-gateway-platform',
    stackLabel: '05 Web & Gateway',
    color: '#a855f7',
    role: 'Client-facing REST/API gateway exposing SwarmIntelligence, HPO, SidecarGraphs, KGE, and ML.LLM over HTTP.',
    path: 'src/HFLabs/Products/WebGateway',
    submodules: ['REST API Router', 'HPO & KGE Endpoints', 'LLM Proxy'],
    capabilities: ['HTTP serving', 'Unified API routing'],
    integrations: ['HFLabs.SwarmIntelligence', 'HyperparameterOptimization', 'SidecarGraphs', 'KGE', 'ML.LLM'],
    dependsOn: ['lib-swarm', 'lib-sidecar', 'lib-ml-llm-l0'],
    productUrl: '/products/web-gateway'
  },
  {
    id: 'webui-core',
    name: 'WebUI.Core',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'web-gateway-platform',
    stackLabel: '05 Web & Gateway',
    color: '#a855f7',
    role: 'Shared web UI component library integrating directly with PoplarCppAPIWrapper.',
    path: 'src/HFLabs/Products/WebUI.Core',
    submodules: ['Shared Components', 'Poplar Integration Bridge'],
    capabilities: ['Web UI integration', 'Component reuse'],
    integrations: ['PoplarCppAPIWrapper'],
    dependsOn: ['found-poplar'],
    productUrl: '/products/webui-core'
  },
  {
    id: 'web-root',
    name: 'Web Root',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'web-gateway-platform',
    stackLabel: '05 Web & Gateway',
    color: '#a855f7',
    role: 'Embeds frontend static resources and structured plugin manifests (featureStructures.json, plugins.manifest.json).',
    path: 'src/HFLabs/Products/Web Root',
    submodules: ['featureStructures.json', 'plugins.manifest.json', 'Embedded Assets'],
    capabilities: ['Static content', 'Embedded resource access'],
    integrations: ['WebUI.Core', 'WebGateway'],
    dependsOn: ['webui-core', 'web-gateway'],
    productUrl: '/products/web-root'
  },
  {
    id: 'codebase-management',
    name: 'CodebaseManagement',
    shortName: 'CodebaseMgmt',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'developer-workspace-lifecycle',
    stackLabel: '06 Workspace & Lifecycle',
    color: '#f59e0b',
    role: 'Desktop workspace for managing source projects built on CanvasCore and CanvasWinForms.',
    path: 'src/HFLabs/Products/CodebaseManagement',
    submodules: ['Repository Explorer', 'Canvas Project View'],
    capabilities: ['Repository management', 'Desktop interaction'],
    integrations: ['CanvasCore', 'CanvasWinForms'],
    dependsOn: ['orch-canvas'],
    productUrl: '/products/codebase-management'
  },
  {
    id: 'launch-control',
    name: 'LaunchControl',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'developer-workspace-lifecycle',
    stackLabel: '06 Workspace & Lifecycle',
    color: '#f59e0b',
    role: 'Desktop interface for controlling application launches via LCApp, shared with ClusterManagement.',
    path: 'src/HFLabs/Products/LaunchControl',
    submodules: ['LCApp Host', 'Process Profiles'],
    capabilities: ['Launch management', 'Desktop interaction'],
    integrations: ['LCApp', 'ClusterManagement'],
    dependsOn: ['cluster-management', 'found-core'],
    productUrl: '/products/launch-control'
  },
  {
    id: 'startup-acceleration',
    name: 'StartupAcceleration',
    shortName: 'StartupAccel',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'developer-workspace-lifecycle',
    stackLabel: '06 Workspace & Lifecycle',
    color: '#f59e0b',
    role: 'Desktop utility for startup acceleration settings and persisted runtime state.',
    path: 'src/HFLabs/Products/StartupAcceleration',
    submodules: ['Core', 'Desktop', 'Persistence'],
    capabilities: ['Startup configuration', 'State persistence', 'Desktop interaction'],
    integrations: ['Core'],
    dependsOn: ['found-core'],
    productUrl: '/products/startup-acceleration'
  },
  {
    id: 'installer',
    name: 'Installer',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'developer-workspace-lifecycle',
    stackLabel: '06 Workspace & Lifecycle',
    color: '#f59e0b',
    role: 'Component installation and local environment setup utility for HFLabs packages.',
    path: 'src/HFLabs/Products/Installer',
    submodules: ['Component Setup', 'Manifest Verifier'],
    capabilities: ['Installation', 'Component setup'],
    integrations: ['Core'],
    dependsOn: ['found-core'],
    productUrl: '/products/installer'
  },
  {
    id: 'updater',
    name: 'Updater',
    layer: 'surfaces',
    kind: 'product',
    stackId: 'developer-workspace-lifecycle',
    stackLabel: '06 Workspace & Lifecycle',
    color: '#f59e0b',
    role: 'Update processing and application maintenance utility for installed components.',
    path: 'src/HFLabs/Products/Updater',
    submodules: ['Delta Patcher', 'Maintenance Runner'],
    capabilities: ['Update processing', 'Application maintenance'],
    integrations: ['Core'],
    dependsOn: ['found-core'],
    productUrl: '/products/updater'
  },

  // =========================================================================
  // LAYER 02: ORCHESTRATION & ROUTING LAYER
  // =========================================================================
  {
    id: 'swarmdev',
    name: 'SwarmDev',
    layer: 'orchestration',
    kind: 'product',
    stackId: 'agentic-orchestration',
    stackLabel: '03 Agentic & Workflows',
    color: '#818cf8',
    role: 'Conversational planning, evidence grounding, and execution routing pipeline for dev requests.',
    path: 'src/HFLabs/Products/SwarmDev',
    submodules: ['SwarmDev.Contracts', 'SwarmDev.Engine', 'SwarmDev.Analysis', 'SwarmDev.Director', 'SwarmDev.Host', 'SwarmDev.ControlRoom'],
    capabilities: ['Intent analysis', 'Task planning', 'Evidence grounding', 'Execution routing', 'Diagnostics'],
    integrations: ['CanvasBundles/SwarmDev', 'Schemas', 'ML.Language', 'HFLabs.GraphRAG'],
    dependsOn: ['orch-canvas', 'lib-graphrag', 'lib-models'],
    productUrl: '/products/swarmdev'
  },
  {
    id: 'l0llm-assimilant',
    name: 'L0Llm.Assimilant',
    layer: 'orchestration',
    kind: 'product',
    stackId: 'local-llm-reasoning',
    stackLabel: '01 Local LLM & Knowledge',
    color: '#38bdf8',
    role: 'Prepares grounded requests and routes unresolved prompts to L0Llm using Horizon expansion and GraphRAG retrieval.',
    path: 'src/HFLabs/Products/L0Llm.Assimilant',
    submodules: ['run_assimilant.py', 'Horizon Expander', 'Symbolic Resolver', 'HTTP Proxy'],
    capabilities: ['Horizon expansion', 'Graph retrieval', 'Symbolic resolution', 'HTTP proxying', 'Evidence grounding'],
    integrations: ['HFLabs.Horizon', 'HFLabs.GraphRAG', 'L0Llm HTTP serving'],
    dependsOn: ['lib-horizon', 'lib-graphrag', 'l0llm'],
    productUrl: '/products/l0llm-assimilant'
  },
  {
    id: 'query-accel',
    name: 'QueryAccel',
    layer: 'orchestration',
    kind: 'product',
    stackId: 'cluster-hardware-data',
    stackLabel: '04 Cluster & Hardware Data',
    color: '#f43f5e',
    role: 'Bridges SQL Server and PostgreSQL queries to accelerator services via dedicated microservices and SidecarGraphs.',
    path: 'src/HFLabs/Products/QueryAccel',
    submodules: ['QueryAccelService', 'SqlIpuBridgeMicroservice', 'PostgresIpuQueryAccel'],
    capabilities: ['Query execution', 'SQL Server bridge', 'PostgreSQL integration'],
    integrations: ['SidecarGraphs', 'PoplarCppAPIWrapper', 'HFLabs.Hardware.Accelerator'],
    dependsOn: ['lib-sidecar', 'found-poplar', 'found-accelerator'],
    productUrl: '/products/queryaccel'
  },
  {
    id: 'cluster-management',
    name: 'ClusterManagement',
    layer: 'orchestration',
    kind: 'product',
    stackId: 'cluster-hardware-data',
    stackLabel: '04 Cluster & Hardware Data',
    color: '#f43f5e',
    role: 'Coordinates cluster administration, launch control, and node/storage operations across RDMA fabrics.',
    path: 'src/HFLabs/Products/ClusterManagement',
    submodules: ['StorageNodeAgent', 'LCApp', 'LaunchControl', 'HFLabs.Hardware.ClusterManagement*'],
    capabilities: ['Cluster administration', 'Control room', 'Storage node management'],
    integrations: ['CanvasWinForms', 'Networking.RDMA', 'HFLabs.Hardware.Accelerator'],
    dependsOn: ['orch-canvas', 'found-rdma', 'found-accelerator'],
    productUrl: '/products/cluster-management'
  },
  {
    id: 'orch-canvas',
    name: 'Canvas*',
    layer: 'orchestration',
    kind: 'library',
    color: '#94a3b8',
    consumers: '10–15 consumers',
    role: 'Shared node-graph canvas UI and extensibility framework powering AutoMLApp, GraphRAG, SwarmDev, ClusterManagement, and CodebaseManagement.',
    submodules: ['CanvasCore', 'CanvasExtensibility', 'CanvasWinForms', 'CanvasBundles/*'],
    capabilities: ['Visual node-graph editing', 'Bundle extensibility', 'Desktop WinForms hosting'],
    integrations: ['Core'],
    dependsOn: ['found-core']
  },
  {
    id: 'orch-tui',
    name: 'HFLabs.Tui',
    layer: 'orchestration',
    kind: 'library',
    color: '#94a3b8',
    consumers: '6 consumers',
    role: 'Shared terminal UI and PTY control substrate for cross-platform interactive consoles and operator tools.',
    submodules: ['HFLabs.Tui.WinForms', 'HFLabs.Tui.Pty'],
    capabilities: ['Terminal rendering', 'PTY session hosting'],
    integrations: ['Core'],
    dependsOn: ['found-core']
  },

  // =========================================================================
  // LAYER 03: DOMAIN LIBRARIES
  // =========================================================================
  {
    id: 'lib-swarm',
    name: 'HFLabs.SwarmIntelligence',
    shortName: 'SwarmIntelligence',
    layer: 'libraries',
    kind: 'library',
    color: '#06b6d4',
    consumers: '23 consumers',
    role: 'Core swarm metaheuristic optimization library powering HyperSwarmOptimizationSuite, WebGateway, and GPU-offloaded search.',
    capabilities: ['Core & hybrid swarm algorithms', 'Director ensembles', 'Multi-objective Pareto tuning'],
    integrations: ['Models', 'LevelZero.NET', 'Core'],
    dependsOn: ['lib-models', 'found-levelzero', 'found-core']
  },
  {
    id: 'lib-graphrag',
    name: 'HFLabs.GraphRAG',
    layer: 'libraries',
    kind: 'library',
    color: '#38bdf8',
    role: 'In-memory typed graph store, SIMD vector search, and GraphRAG.Core / ML.LLM.GraphRag retrieval engine.',
    submodules: ['GraphRAG.Core', 'HFLabs.GraphRAG.Core', 'ML.LLM.GraphRag'],
    capabilities: ['Typed property graph', 'SIMD vector retrieval', 'Multi-hop traversal'],
    integrations: ['Models', 'Core'],
    dependsOn: ['lib-models', 'found-core']
  },
  {
    id: 'lib-horizon',
    name: 'HFLabs.Horizon',
    layer: 'libraries',
    kind: 'library',
    color: '#38bdf8',
    role: 'Horizon expansion and symbolic reasoning library grounding requests prior to LLM inference.',
    capabilities: ['Horizon expansion', 'Symbolic resolution', 'Evidence chains'],
    integrations: ['HFLabs.GraphRAG', 'Core'],
    dependsOn: ['lib-graphrag', 'found-core']
  },
  {
    id: 'lib-ml-llm-l0',
    name: 'ML.LLM.LevelZero',
    layer: 'libraries',
    kind: 'library',
    color: '#a855f7',
    role: 'Managed local LLM inference library targeting Intel Level Zero GPUs and ONNX model graphs.',
    capabilities: ['Level Zero LLM kernels', 'Speculative decode primitives', 'Quantized execution'],
    integrations: ['LevelZero.NET', 'Models', 'ONNX'],
    dependsOn: ['found-levelzero', 'lib-models', 'lib-onnx']
  },
  {
    id: 'lib-tabular',
    name: 'TabularAutoML',
    layer: 'libraries',
    kind: 'library',
    color: '#06b6d4',
    role: 'Tabular AutoML pipelines, strategy search, and model evaluation library behind AutoMLApp.',
    submodules: ['TabularAutoML', 'TabularAutoMLStrategies'],
    capabilities: ['Automated feature prep', 'Strategy evaluation', 'ONNX export'],
    integrations: ['Models', 'ONNX', 'Core'],
    dependsOn: ['lib-models', 'lib-onnx', 'found-core']
  },
  {
    id: 'lib-models',
    name: 'Models',
    layer: 'libraries',
    kind: 'library',
    color: '#94a3b8',
    consumers: '44 consumers',
    role: 'Shared domain model contracts, schemas, and serialization primitives across 44 monorepo consumers.',
    capabilities: ['Shared DTOs & schemas', 'Model contracts'],
    integrations: ['Core'],
    dependsOn: ['found-core']
  },
  {
    id: 'lib-onnx',
    name: 'ONNX',
    layer: 'libraries',
    kind: 'library',
    color: '#94a3b8',
    consumers: '13 consumers',
    role: 'Shared ONNX runtime integration and model graph execution substrate across 13 consumers.',
    capabilities: ['ONNX model loading', 'Inference execution'],
    integrations: ['Core'],
    dependsOn: ['found-core']
  },
  {
    id: 'lib-sidecar',
    name: 'SidecarGraphs & FeatureStore',
    shortName: 'SidecarGraphs',
    layer: 'libraries',
    kind: 'library',
    color: '#f43f5e',
    role: 'Auxiliary graph indexing and feature store layers supporting QueryAccel and WebGateway.',
    submodules: ['SidecarGraphs', 'FeatureStore'],
    capabilities: ['Sidecar graph queries', 'Feature lookup'],
    integrations: ['TileMapping', 'Core'],
    dependsOn: ['found-tilemapping', 'found-core']
  },

  // =========================================================================
  // LAYER 04: HARDWARE & RUNTIME FOUNDATION
  // =========================================================================
  {
    id: 'found-levelzero',
    name: 'LevelZero.NET',
    layer: 'foundation',
    kind: 'foundation',
    color: '#f43f5e',
    consumers: '20 consumers',
    role: 'Zero-allocation managed .NET bindings for Intel oneAPI Level Zero with pre-compiled SPIR-V and .zebin kernel catalogs.',
    capabilities: ['USM zero-copy buffers', 'Pre-compiled Intel GPU kernels', '11 GPU architectures'],
    integrations: ['Core'],
    dependsOn: ['found-core'],
    productUrl: '/products/levelzero',
    releaseUrl: 'https://github.com/hf-laboratories/LevelZero.NET/releases/tag/v2.0.0',
    releaseLabel: 'Release v2.0.0'
  },
  {
    id: 'found-poplar',
    name: 'PoplarCppAPIWrapper',
    shortName: 'Poplar / IPU',
    layer: 'foundation',
    kind: 'foundation',
    color: '#10b981',
    role: 'Managed and native C/C++ wrapper layer for Graphcore Poplar IPU resident graph execution.',
    capabilities: ['Poplar C++ ABI shim', 'Resident IPU graphs', 'FIFO host streaming'],
    integrations: ['TileMapping', 'Exchanges', 'Core'],
    dependsOn: ['found-tilemapping', 'found-exchanges', 'found-core'],
    productUrl: '/products/poplar',
    releaseUrl: 'https://github.com/hf-laboratories/Poplar.NET/releases/tag/v1.0.0-preview',
    releaseLabel: 'Preview v1.0.0'
  },
  {
    id: 'found-tilemapping',
    name: 'TileMapping',
    layer: 'foundation',
    kind: 'foundation',
    color: '#f59e0b',
    consumers: '20 consumers',
    role: 'Hardware tile allocation, partitioning, and topology mapping foundation used by 20 consumers.',
    capabilities: ['Tile allocation', 'Topology partitioning'],
    integrations: ['Exchanges', 'Core'],
    dependsOn: ['found-exchanges', 'found-core']
  },
  {
    id: 'found-exchanges',
    name: 'Exchanges',
    layer: 'foundation',
    kind: 'foundation',
    color: '#f59e0b',
    role: 'Deterministic cross-tile and host-to-accelerator memory exchange primitives.',
    capabilities: ['Exchange buffers', 'Sync primitives'],
    integrations: ['Core'],
    dependsOn: ['found-core']
  },
  {
    id: 'found-accelerator',
    name: 'HFLabs.Hardware.Accelerator',
    shortName: 'Accelerator',
    layer: 'foundation',
    kind: 'foundation',
    color: '#f43f5e',
    role: 'Unified hardware accelerator abstraction and gRPC execution substrate targeting heterogeneous devices.',
    capabilities: ['Multi-backend execution', 'gRPC plan envelopes'],
    integrations: ['LevelZero.NET', 'PoplarCppAPIWrapper', 'Core'],
    dependsOn: ['found-levelzero', 'found-poplar', 'found-core'],
    productUrl: '/products/accelerator'
  },
  {
    id: 'found-rdma',
    name: 'Networking.RDMA',
    layer: 'foundation',
    kind: 'foundation',
    color: '#f43f5e',
    consumers: '14 consumers',
    role: 'HFLabs.Hardware.Networking.RDMA low-latency zero-copy cluster transport across 14 consumers.',
    capabilities: ['RDMA transport', 'Zero-copy cluster messaging'],
    integrations: ['Core'],
    dependsOn: ['found-core']
  },
  {
    id: 'found-core',
    name: 'Core',
    layer: 'foundation',
    kind: 'foundation',
    color: '#38bdf8',
    consumers: '54 consumers',
    role: 'Universal HFLabs runtime foundation providing primitives, diagnostics, and shared abstractions across 54 consumers.',
    capabilities: ['Shared primitives', 'Runtime abstractions', 'Monorepo baseline'],
    integrations: ['Consumed across all 6 functional stacks'],
    dependsOn: []
  }
];
