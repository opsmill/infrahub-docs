/**
 * Catalogue of hands-on labs shown on the /labs page.
 *
 * This file is the single place to add, reorder or retire a lab. Nothing on
 * the page is derived from Instruqt at build time: every lab listed here is a
 * deliberate curation decision.
 *
 * This page is the only description of a lab the docs site carries. The per-lab
 * pages that used to live under /learn/labs/ were removed once their content
 * moved into `overview` and `whatYouWillLearn` below, so keep those fields
 * substantial: a reader deciding whether to spend an hour has nothing else.
 *
 * How to add a lab:
 *   1. Create a named invite for the lab in Instruqt (Manage > track > Invites)
 *      so launches from this page are attributed separately from opsmill.com.
 *      Paste it into `inviteUrl`. Until an invite exists the public `trackUrl`
 *      is used as a fallback.
 *   2. Add an entry to `labs` below, including at least one topic so the lab
 *      can be found through the topic filter.
 *   3. Add the lab's `id` to a section in `sections`. A track lists its labs in
 *      learning order; a group is an unordered set.
 *
 * How to retire a lab: set `status: 'retired'`. The card disappears, any track
 * that referenced it renumbers without a gap, and it drops out of the filter
 * counts. Do not delete the entry straight away, so the reason and the old
 * links stay in history.
 *
 * Page order is the order of `sections`. Move a section to move it on the page.
 */

export type LabLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type LabStatus = 'active' | 'retired';

/**
 * Topics power the topic filter. Keep this list short: a topic that matches
 * every lab, or only ever one, is not worth filtering on. Add a new topic only
 * when an existing one genuinely does not describe the lab.
 */
export const TOPICS = {
  'getting-started': 'Getting started',
  'schema-modeling': 'Schema and data modeling',
  'data-quality': 'Data quality and validation',
  automation: 'Automation and workflows',
  'config-rendering': 'Configuration rendering',
  testing: 'Testing',
  observability: 'Observability',
} as const;

export type LabTopic = keyof typeof TOPICS;

export type LabOwner = {
  /** Person or organisation that authored and supports the lab. */
  name: string;
  /** Optional link to the owner's site or profile. */
  url?: string;
};

export type Lab = {
  /** Stable identifier referenced by sections. */
  id: string;
  /** Card title. */
  title: string;
  /** One sentence for the card. The long version goes in `overview`. */
  description: string;
  /** Approximate time to completion, in minutes. */
  durationMinutes: number;
  level: LabLevel;
  /** At least one. Drives the topic filter. */
  topics: LabTopic[];
  /** Public Instruqt track URL. Used when no invite has been created yet. */
  trackUrl: string;
  /** Named Instruqt invite for this page. Preferred launch target. */
  inviteUrl?: string;
  /** One or two paragraphs shown in the details dialog. */
  overview: string;
  /** Outcome bullets shown in the details dialog. */
  whatYouWillLearn: string[];
  /** What a reader needs before starting. Shown on the card and in the dialog. */
  prerequisites?: string;
  /** Set for labs OpsMill hosts but does not author. Drives the author filter. */
  owner?: LabOwner;
  status: LabStatus;
};

/** An ordered sequence of labs meant to be taken start to finish. */
export type TrackSection = {
  kind: 'track';
  id: string;
  title: string;
  /** Two sentences at most: the storyline and who it is for. */
  description: string;
  /** Lab ids in learning order. */
  labIds: string[];
  /** Shown in the track's details dialog. */
  overview: string;
  whatYouWillLearn: string[];
  prerequisites?: string;
};

/** A set of standalone labs with no prescribed order. */
export type GroupSection = {
  kind: 'group';
  id: string;
  title: string;
  description: string;
  /** Lab ids. Display order only, carries no learning order. */
  labIds: string[];
};

export type Section = TrackSection | GroupSection;

const INSTRUQT_TRACKS = 'https://play.instruqt.com/opsmill/tracks';

export const labs: Lab[] = [
  // --- Infrahub: Fundamentals to Expert -----------------------------------
  // Docs stated ~5 hours across the five labs. Instruqt sets no per-lab
  // duration, so each is recorded as 1 hour.
  {
    id: 'orientation',
    title: 'Orientation',
    description:
      'Load a base schema, seed the OtterNet topology, and explore the data with GraphQL, infrahubctl and the Python SDK.',
    durationMinutes: 60,
    level: 'Beginner',
    topics: ['getting-started', 'schema-modeling'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-orientation`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/ndncxvvluews',
    overview:
      'The entry point to the OtterNet series. Load a base schema, seed a two-site topology covering London and Amsterdam, and explore the result in the built-in GraphQL explorer. You also reach Infrahub programmatically with infrahubctl and the Python SDK, finishing with a fully populated instance ready for the labs that follow.',
    whatYouWillLearn: [
      'Load DCIM, IPAM and Location node types from the schema library using infrahubctl',
      'Seed a realistic two-site topology with devices, groups and IP addresses',
      'Explore the data with the built-in GraphQL explorer',
      'Reach the same data programmatically from the Python SDK',
    ],
    status: 'active',
  },
  {
    id: 'schema-modeling',
    title: 'Schema Modeling',
    description:
      'Design a site-design hierarchy, add custom generics and nodes, and extend existing node types with new attributes and relationships.',
    durationMinutes: 60,
    level: 'Beginner',
    topics: ['schema-modeling'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-schema-modeling`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/2w9mrgb2hiiy',
    overview:
      'OtterNet standardises its sites around reusable blueprints called Site Designs. A large campus always has two border routers, two distribution switches and four access switches, and encoding that blueprint in Infrahub is what unlocks the automated provisioning you build later in the series.',
    whatYouWillLearn: [
      'Define a generic hierarchy that captures a site design',
      'Extend the existing site node with an ASN, a design and a management subnet',
      'Build the resource pools and device templates a Generator later draws from',
      'Bring a new site, Munich, online and assign it a design',
    ],
    status: 'active',
  },
  {
    id: 'enforcement-validation',
    title: 'Enforcement and Validation',
    description:
      'See how schema constraints, branch isolation, proposed changes, Python checks and profiles keep data quality high.',
    durationMinutes: 60,
    level: 'Intermediate',
    topics: ['data-quality'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-enforcement`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/qeaxcdqe0sz8',
    overview:
      'Infrahub enforces data quality at every layer rather than in one place. Schema constraints fire the moment data is written, branch isolation keeps every mutation off main until it has been reviewed, Python checks run against proposed changes, and Profiles keep shared values consistent by construction.',
    whatYouWillLearn: [
      'Apply schema constraints that reject bad data on write',
      'Keep every change isolated on a branch until it is reviewed',
      'Run Python checks against a proposed change',
      'Use Profiles to keep shared values consistent across objects',
    ],
    status: 'active',
  },
  {
    id: 'design-driven-generator',
    title: 'Design-Driven Generator',
    description:
      'Write and run a Generator that provisions the Munich site, allocating devices, ASNs and management IPs from the source of truth.',
    durationMinutes: 60,
    level: 'Intermediate',
    topics: ['automation'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-generator`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/ul1nwuglxhru',
    overview:
      'Generators turn a design into real objects. Here you write one that reads OtterNet campus site design and provisions every device at the new Munich site automatically, with the right names and the right resources, none of it typed by hand.',
    whatYouWillLearn: [
      'Write a Generator that reads a site design',
      'Create devices from templates in bulk',
      'Allocate ASNs and management IP addresses from resource pools',
      'Run the Generator and inspect exactly what it produced',
    ],
    status: 'active',
  },
  {
    id: 'transforms-config-rendering',
    title: 'Transforms and Config Rendering',
    description:
      'Render a deployable router configuration from a Jinja2 Transform, pulling every value from the source of truth.',
    durationMinutes: 60,
    level: 'Intermediate',
    topics: ['config-rendering'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-transforms`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/eha2fxwprzok',
    overview:
      'The closing lab of the OtterNet series. Explore a Jinja2 Transform and render a complete, deployable router configuration for a Munich device, with every value pulled from the source of truth rather than typed into a template.',
    whatYouWillLearn: [
      'Read a Jinja2 Transform and the GraphQL query behind it',
      'Render a full device configuration from source-of-truth data',
      'Trace each rendered value, from hostname to BGP ASN, back to the object it came from',
    ],
    status: 'active',
  },

  // --- Infrahub Git integration -------------------------------------------
  // Written from the track.yml and challenge assignments in
  // opsmill/infrahub-instruqt PR #103. Durations are the sum of the challenge
  // time limits. The track.yml time limit (120 minutes) is the sandbox limit,
  // not the expected time.
  {
    id: 'git-read-only',
    title: 'Infrahub Git Integration 1: Read-Only Repository',
    description:
      'Connect a read-only repository, develop a change on a Git feature branch, import each commit when you choose, and merge it in Git and in Infrahub.',
    durationMinutes: 52,
    level: 'Intermediate',
    topics: ['automation', 'config-rendering'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-git-read-only`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/hyaavtcvigxk',
    overview:
      'The first lab of the Infrahub Git integration series, on the OtterNet network of three sites and 14 devices. You connect the Git repository to Infrahub as a read-only repository that follows the Git branch develop. You then add a syslog server to each site on a Git feature branch, and render it in the router configurations. A read-only repository imports nothing until you ask: you change its ref on an Infrahub branch, or click Import latest commit. The change passes two reviews: a pull request in Git and a Proposed Change in Infrahub.',
    whatYouWillLearn: [
      'Connect a read-only repository that follows one Git branch, and view the checks and transforms it brings in',
      'Point the repository ref on an Infrahub branch at a Git feature branch, while main keeps following develop',
      'Import a new commit by hand with Check remote now and Import latest commit',
      'Review the file diff and the changed router configurations in a Proposed Change',
      'Point the Infrahub branch back at develop before the merge, so main keeps the right ref',
      'Merge the change with a pull request in Git and a Proposed Change in Infrahub',
    ],
    prerequisites: 'Know Infrahub branches, Proposed Changes and basic Git commands.',
    status: 'active',
  },
  {
    id: 'git-read-write',
    title: 'Infrahub Git Integration 2: Read-Write Repository',
    description:
      'Push a Git feature branch and view Infrahub import it on its own, iterate in an open Proposed Change, and view Infrahub push the merge to Git.',
    durationMinutes: 40,
    level: 'Intermediate',
    topics: ['automation', 'config-rendering'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-git-read-write`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/fnxocaxjdoej',
    overview:
      'The second lab of the Infrahub Git integration series. It starts where the first lab ends, so you can also start here. The repository is now a read-write repository. You add an NTP pool to each site on a Git feature branch. Infrahub creates the Infrahub branch and imports every push, for each Git branch that matches its import filter. You iterate in an open Proposed Change and merge it in Infrahub only. Infrahub then pushes the merge to Git. The lab ends with a comparison of the read-only and read-write cycles.',
    whatYouWillLearn: [
      'View the import filter that decides which Git branches Infrahub imports',
      'Push a Git feature branch and view Infrahub create the Infrahub branch and import it',
      'Open a Proposed Change early, push a second commit, and view the router configurations change',
      'Run the checks of an open Proposed Change again with Retry all, because a push does not run them',
      'Merge in Infrahub and view the merge in Git develop, with no pull request',
      'Compare who creates branches, imports pushes and merges into Git in each repository type',
    ],
    prerequisites: 'Know Infrahub branches, Proposed Changes and basic Git commands.',
    status: 'active',
  },
  {
    id: 'git-promotion',
    title: 'Infrahub Git Integration 3: Promote Changes to Production',
    description:
      'Promote three features from a develop Infrahub instance to a production instance with one Git promotion branch and one Proposed Change.',
    durationMinutes: 35,
    level: 'Intermediate',
    topics: ['automation'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-git-promotion`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/wsfxd4skwix5',
    overview:
      'The closing lab of the Infrahub Git integration series. It starts where the second lab ends, so you can also start here. You work with two Infrahub instances that share one Git repository. Infrahub Dev follows Git develop and imports feature branches. Infrahub Prod follows Git production and imports promotion branches. You create one promotion branch in Git from develop, which carries three features. Only Infrahub Prod imports it. You review the schema, files, data and router configurations in one Proposed Change on Infrahub Prod, and merge it.',
    whatYouWillLearn: [
      'Compare two Infrahub instances that follow different Git branches of one repository',
      'Create a promotion branch in Git that holds what develop holds at that moment',
      'View how the import filter of each instance decides which instance imports a branch',
      'Review the schema, file, data and router configuration changes of a promotion in one Proposed Change',
      'Merge the promotion and view Git production and Infrahub Prod follow',
      'Give every promotion branch a new name, so an old branch name cannot bring back an old commit',
    ],
    prerequisites: 'Know Infrahub branches, Proposed Changes and basic Git commands.',
    status: 'active',
  },

  // --- Infrahub and Arista AVD Workshop -----------------------------------
  // Written from the track descriptions and challenges in the Instruqt manage
  // view (opsmill org, read 2026-11-27). Durations are the Instruqt track time
  // limits.
  {
    id: 'avd-workshop-infrahub',
    title: 'Infrahub and AVD Workshop 1: Infrahub',
    description:
      'Explore a data center design in Infrahub: edit and query data, work on a branch, let a generator build a data center, and merge it through a proposed change.',
    durationMinutes: 120,
    level: 'Beginner',
    topics: ['getting-started', 'schema-modeling', 'automation'],
    trackUrl: `${INSTRUQT_TRACKS}/avd-workshop-infrahub`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/sqaoe3oywfuk',
    overview:
      'The first part of the Infrahub and Arista AVD workshop. It covers intent: the data that describes what the network should be. You explore a data center design in Infrahub, edit and query its data, work on a branch, allocate prefixes from a resource pool, let a generator build a data center from a design, render its device configurations as artifacts, and merge the result through a proposed change. The third lab applies the same steps to an Arista fabric built with AVD.',
    whatYouWillLearn: [
      'Read how the schema defines what Infrahub stores and how nodes relate',
      'Change data in the web interface and read it back through the API',
      'Make a change on a branch and compare it with main',
      'Allocate unique prefixes from a resource pool, even across separate branches',
      'Separate the design for every data center of a kind from the data for one, and let a generator build the result',
      'Render device configuration as artifacts, so the configuration always matches the data',
      'Review the data and configuration changes of a branch in a proposed change, then merge it',
    ],
    prerequisites: 'No prior experience with Infrahub required.',
    status: 'active',
  },
  {
    id: 'avd-workshop-avd',
    title: 'Infrahub and AVD Workshop 2: AVD',
    description:
      'Describe a fabric in YAML, generate EOS configurations with AVD, deploy them to a containerlab topology, and validate the result with ANTA.',
    durationMinutes: 90,
    level: 'Intermediate',
    topics: ['config-rendering', 'automation', 'testing'],
    trackUrl: `${INSTRUQT_TRACKS}/avd-workshop-avd`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/ymhkup0uspvb',
    overview:
      'The second part of the Infrahub and Arista AVD workshop: a hands-on primer on the AVD workflow, with no Infrahub involved. You describe a single-site fabric in YAML, generate EOS configurations, deploy them to a containerlab topology, and validate the result with ANTA. In the third lab you run the same AVD workflow from Infrahub.',
    whatYouWillLearn: [
      'Read the AVD data models and how they describe the topology',
      'Generate EOS configurations with eos_designs and eos_cli_config_gen',
      'Add network services by defining VLANs and SVIs for a tenant, then rebuild',
      'Deploy to the containerlab fabric and ping between hosts',
      'Verify the full fabric state with ANTA',
    ],
    status: 'active',
  },
  {
    id: 'avd-workshop-infrahub-avd',
    title: 'Infrahub and AVD Workshop 3: Infrahub and AVD Together',
    description:
      'Build the AVD lab fabric from Infrahub with the AVD reference design, then make day-2 changes on branches and review each one through a proposed change.',
    durationMinutes: 155,
    level: 'Advanced',
    topics: ['automation', 'config-rendering'],
    trackUrl: `${INSTRUQT_TRACKS}/avd-workshop-infrahub-avd`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/adahhgsqxwe5',
    overview:
      'The closing part of the Infrahub and Arista AVD workshop. You work with the Infrahub AVD reference design and the fabric from the AVD lab: two spines and four leaves in two MLAG pairs. You explore the fabric design in Infrahub, run the generators that build its switches on a branch, view the AVD inputs and the EOS configurations rendered from the data, and merge the fabric through a proposed change. You then make day-2 changes, each on a branch and through a proposed change: add a network segment, add a server, add a rack and change a setting of the whole fabric.',
    whatYouWillLearn: [
      'View the fabric, pod, racks and pools that describe a fabric before any switch exists',
      'Run the generator chain that builds the switches and their AVD inputs on a branch',
      'Review a new fabric in a proposed change, with its checks and configurations, and merge it',
      'Add a VLAN and its gateway as data, and review the configuration change before it reaches the switches',
      'Add a server from a template and a rack with its MLAG pair of leaves, with generators doing the cabling',
      'Change a fabric-wide setting, regenerate, and review every configuration it changes',
      'View the ANTA test catalog and containerlab topology rendered from the same fabric data',
    ],
    prerequisites:
      'Complete Infrahub and AVD Workshop 1: Infrahub and Infrahub and AVD Workshop 2: AVD first.',
    status: 'active',
  },

  // --- Standalone Infrahub labs -------------------------------------------
  // Titles follow the docs wording. Instruqt titles differ (Infrahub getting
  // started, Infrahub schema introduction, Infrahub artifact introduction).
  // Durations follow Instruqt where it sets one.
  {
    id: 'first-tour',
    title: 'First Tour of Infrahub',
    description:
      'A guided overview of branching, the flexible schema and unified storage, to see what Infrahub does and whether it fits your needs.',
    durationMinutes: 60,
    level: 'Beginner',
    topics: ['getting-started'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-getting-started`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/7jdp4cuqbcvb',
    overview:
      'Infrahub combines Git-like version control with a flexible graph database, across three core pillars: branching and version control, a flexible schema, and unified storage. This lab gives you a ready-to-use environment to explore all three with no setup overhead, through practical exercises against a running instance.',
    whatYouWillLearn: [
      'See how branching and version control apply to infrastructure data',
      'Understand how a flexible schema puts you in control of the data model',
      'Store files alongside data through the Git repository integration',
      'Judge whether Infrahub fits your own infrastructure management needs',
    ],
    prerequisites: 'No prior experience with Infrahub required.',
    status: 'active',
  },
  {
    id: 'schema-deep-dive',
    title: 'Schema Deep Dive',
    description:
      'Consume the schema library, create your own schema, and safely extend one that is already in use.',
    durationMinutes: 120,
    level: 'Intermediate',
    topics: ['schema-modeling'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-schema-introduction`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/tvg3faduoyuj',
    overview:
      'The Infrahub schema is flexible by design, but that flexibility raises questions the first time you meet it. Where do schemas come from, how do you write your own, and how do you safely extend one that is already in use. This lab walks through all three.',
    whatYouWillLearn: [
      'Consume the schema library to load ready-made node types in minutes',
      'Create a schema from scratch for your own use case',
      'Extend an existing schema with new attributes and relationships',
    ],
    prerequisites: 'Complete First Tour of Infrahub first.',
    status: 'active',
  },
  {
    id: 'deploy-first-configuration',
    title: 'Deploy Your First Configuration',
    description:
      'Build a GraphQL query and a Jinja2 template, connect a Git repository, and generate a real device configuration as an artifact.',
    durationMinutes: 60,
    level: 'Intermediate',
    topics: ['config-rendering', 'automation'],
    trackUrl: `${INSTRUQT_TRACKS}/infrahub-artifact-introduction`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/hqia0uwvqe94',
    overview:
      'Artifact generation combines structured data, GraphQL queries and Jinja2 templates to produce deployable device configuration, so the data and the templates that consume it never drift apart. In this lab you build that pipeline yourself: define the query, write the template, and generate a real device configuration from the source of truth.',
    whatYouWillLearn: [
      'Write focused GraphQL queries that extract exactly the data a template needs',
      'Build reusable Jinja2 templates for device configuration',
      'Connect a Git repository so Infrahub imports your queries and transformations',
      'Test changes safely on a branch and validate artifacts through a proposed change',
    ],
    prerequisites: 'Basic experience with Infrahub, Ansible, Jinja and GraphQL.',
    status: 'active',
  },

  // --- AutoCon3 workshop (OpsMill) ----------------------------------------
  // Instruqt sets no duration for these. Values are estimates from the
  // challenge count and should be corrected by whoever ran the workshop.
  {
    id: 'schema-languages-databases',
    title: 'Schema Languages and Databases in Practice',
    description:
      'Compare JSON Schema, GraphQL and Pydantic, then see how the same data lives in SQLite and Neo4j.',
    durationMinutes: 90,
    level: 'Intermediate',
    topics: ['schema-modeling'],
    trackUrl: `${INSTRUQT_TRACKS}/workshop-b2-lab1`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/m3xwbfyrxg1d',
    overview:
      'The lab behind the OpsMill workshop at AutoCon3 in May 2025, in two halves. The first works through three schema languages, Pydantic, JSON Schema and GraphQL, with practical examples of how each one validates data. The second looks at how that data is actually stored, comparing SQLite with Neo4j.',
    whatYouWillLearn: [
      'Compare Pydantic, JSON Schema and GraphQL as ways to describe data',
      'Modify a schema and see the effect on validation',
      'Inspect the same schema and data in SQLite and in Neo4j',
      'See how a graph database handles many-to-many relationships',
    ],
    prerequisites: 'No Infrahub experience required. Basic Python and SQL help.',
    status: 'active',
  },
  {
    id: 'network-modeling-with-infrahub',
    title: 'Network Infrastructure Modeling with Infrahub',
    description:
      'Model a network in Infrahub using a strict combination of role, status and kind, and weigh the benefits and costs of that approach.',
    durationMinutes: 60,
    level: 'Intermediate',
    topics: ['schema-modeling'],
    trackUrl: `${INSTRUQT_TRACKS}/workshop-b2-lab2`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/hbqdymwlcgvj',
    overview:
      'The second lab of the AutoCon3 workshop. Model a network in Infrahub by combining role, status and kind into one strict model, then weigh what that strictness buys you against what it costs. It ends with an open Infrahub sandbox to experiment in.',
    whatYouWillLearn: [
      'Set up a baseline schema in Infrahub',
      'Add an attribute to an existing node and extend the schema with new nodes',
      'Explore the schema and query the data with GraphQL',
      'Judge the trade-offs of a strict role, status and kind model',
    ],
    prerequisites: 'Complete Schema Languages and Databases in Practice first.',
    status: 'active',
  },

  // --- Community and partner labs hosted by OpsMill -----------------------
  // Instruqt sets no duration for these. Values are estimates.
  {
    id: 'ibm-low-code-orchestration',
    title: 'Low-Code Network Orchestration with IBM',
    description:
      'Build low-code workflows with IBM Rapid Infrastructure Automation that open a branch and change request in Infrahub, approve it, and deploy to Arista routers.',
    durationMinutes: 90,
    level: 'Intermediate',
    topics: ['automation'],
    trackUrl: `${INSTRUQT_TRACKS}/workshop-d4-lab1`,
    overview:
      'An IBM workshop on low-code network orchestration with Rapid Infrastructure Automation. Build workflows that expose existing automation as a service to other teams, add ChatOps, and drive a device lifecycle end to end with Infrahub as the source of truth.',
    whatYouWillLearn: [
      'Build a low-code workflow that opens a branch, a service and a change request in Infrahub',
      'Review and merge those changes in Infrahub',
      'Deploy approved configuration to Arista routers from a workflow',
      'Add generative AI assisted trouble ticketing and ChatOps',
    ],
    prerequisites: 'Familiarity with network automation concepts. No IBM product experience required.',
    owner: { name: 'IBM' },
    status: 'retired',
  },
  {
    id: 'modern-network-observability',
    title: 'Modern Network Observability',
    description:
      'Spend a day on call inside a full observability stack: learn PromQL and LogQL, find a broken BGP peer, build a dashboard and alert, and run an incident end to end.',
    durationMinutes: 180,
    level: 'Advanced',
    topics: ['observability'],
    trackUrl: `${INSTRUQT_TRACKS}/modern-network-observability`,
    inviteUrl: 'https://play.instruqt.com/opsmill/invite/exuwohikyyca',
    overview:
      'The AutoCon5 Modern Network Observability workshop, delivered as a lab. A complete, self-contained stack runs in the lab VM, with Prometheus, Loki, Grafana, Alertmanager, Telegraf, Vector, Prefect and Infrahub as the source of truth, fed by a synthetic telemetry generator standing in for a small network. No real network gear is required. You play an engineer on their first deep day of the on-call rotation.',
    whatYouWillLearn: [
      'Learn PromQL and LogQL from scratch against live telemetry',
      'Find a broken BGP peer and tie the metric anomaly to the log line that explains it',
      'Build a Grafana panel and a matching alert rule, and walk the alert lifecycle',
      'Trace an alert through Alertmanager into a workflow that consults Infrahub for intent',
      'Triage a multi-layer incident solo, contain it, recover, and write the runbook',
    ],
    prerequisites: 'Comfortable on a Linux shell. No prior Prometheus, Loki or Grafana experience required.',
    owner: { name: 'Christian Adell', url: 'https://www.linkedin.com/in/christianadell/' },
    status: 'active',
  },
];

/**
 * Page sections, in the order they appear. A section with no active labs is
 * hidden, so a group can sit here empty until its first lab arrives.
 */
export const sections: Section[] = [
  {
    kind: 'track',
    id: 'fundamentals-to-expert',
    title: 'Infrahub: Fundamentals to Expert',
    description:
      'Join the network automation team at OtterNet and take a site from an empty Infrahub instance to a fully automated deployment. Five labs on one shared dataset, each building on the last.',
    labIds: [
      'orientation',
      'schema-modeling',
      'enforcement-validation',
      'design-driven-generator',
      'transforms-config-rendering',
    ],
    overview:
      'Join the network automation team at a fictional operator called OtterNet and learn Infrahub by working through a real use case. The five labs share one dataset and together give a full tour of the product, from schema design to automated configuration deployment. Each builds on the concepts introduced by the one before, so they are best taken in order, but you can finish one and come back for the rest later.',
    whatYouWillLearn: [
      'Modelling infrastructure data with custom node types, generic hierarchies and inheritance',
      'Enforcing data quality through schema constraints, branch isolation and Python checks',
      'Keeping shared values consistent using resource pools and Profiles',
      'Automating provisioning with design-driven Generators',
      'Rendering deployable configuration from source-of-truth data with Jinja2 Transforms',
      'Reaching Infrahub programmatically through infrahubctl and the Python SDK',
    ],
    prerequisites: 'No prior experience with Infrahub required.',
  },
  {
    kind: 'track',
    id: 'infrahub-arista-avd-workshop',
    title: 'Infrahub and Arista AVD Workshop',
    description:
      'Learn Infrahub and Arista AVD separately, then build and change an Arista fabric with both together. Three labs, each building on the last.',
    labIds: ['avd-workshop-infrahub', 'avd-workshop-avd', 'avd-workshop-infrahub-avd'],
    overview:
      'A workshop on using Infrahub as the source of intent for Arista AVD. The first lab works in Infrahub alone and the second in AVD alone, so you see what each tool does before the third lab connects them. In the third lab, Infrahub generates the AVD lab fabric from a design, and every day-2 change starts as data on a branch and is reviewed as configuration in a proposed change.',
    whatYouWillLearn: [
      'Working with data, branches, resource pools, generators and proposed changes in Infrahub',
      'Generating EOS configuration from fabric data with AVD, deploying it to containerlab and validating it with ANTA',
      'Building an Arista fabric from the Infrahub AVD reference design',
      'Making day-2 fabric changes as data on a branch and reviewing the configuration they produce',
    ],
    prerequisites: 'No prior experience with Infrahub or AVD required.',
  },
  {
    kind: 'group',
    id: 'standalone-infrahub-labs',
    title: 'Standalone Infrahub labs',
    description:
      'Self-contained labs on a single topic. Take them in any order, or use one to go deeper on something the track introduced.',
    labIds: ['first-tour', 'schema-deep-dive', 'deploy-first-configuration'],
  },
  {
    kind: 'track',
    id: 'infrahub-git-integration',
    title: 'Infrahub Git Integration',
    description:
      'Take changes from Git into Infrahub with a read-only and a read-write repository, then promote them from a develop instance to a production instance. Each lab starts where the previous one ends, so you can start with any of them.',
    labIds: ['git-read-only', 'git-read-write', 'git-promotion'],
    overview:
      'A series on how Infrahub works with a Git repository, on the OtterNet network. In the first lab you develop a change with a read-only repository, and start every import yourself. In the second you develop a change with a read-write repository, which imports your pushes and pushes its merges back to Git. In the third you promote the changes from a develop Infrahub instance to a production instance, through one Git branch and one Proposed Change. The setup of each lab starts where the previous one ends, so you can start with any of them.',
    whatYouWillLearn: [
      'Connecting a read-only repository and choosing when Infrahub imports each commit',
      'Linking an Infrahub branch to a Git branch through the repository ref',
      'Letting a read-write repository create Infrahub branches, import pushes and push merges to Git',
      'Reviewing file, data and router configuration changes in a Proposed Change',
      'Choosing between a read-only and a read-write repository for your review process',
      'Promoting changes between two Infrahub instances with a Git promotion branch and import filters',
    ],
    prerequisites:
      'Know Infrahub branches, Proposed Changes and basic Git commands. No experience with the Git integration required.',
  },
  {
    kind: 'track',
    id: 'autocon3-workshop',
    title: 'AutoCon3 Workshop: Modeling Infrastructure Data',
    description:
      'The two labs behind the OpsMill workshop at AutoCon3 in May 2025. Start with schema languages and databases in general, then apply the ideas to a network model in Infrahub.',
    labIds: ['schema-languages-databases', 'network-modeling-with-infrahub'],
    overview:
      'The two labs behind the OpsMill workshop at AutoCon3 in May 2025. The first is deliberately not about Infrahub: it compares schema languages and database engines on their own terms. The second applies those ideas to a network model in Infrahub, so the trade-offs you meet in the first lab have somewhere concrete to land.',
    whatYouWillLearn: [
      'How Pydantic, JSON Schema and GraphQL differ as ways to describe data',
      'How the same data is stored in a relational database and in a graph database',
      'How to model a network in Infrahub with a strict role, status and kind model',
    ],
    prerequisites: 'No Infrahub experience required. Basic Python and SQL help.',
  },
  {
    kind: 'group',
    id: 'community-and-partner',
    title: 'Community and partner labs',
    description:
      'Labs built by partners and community members that use Infrahub alongside their own tools. OpsMill hosts them on Instruqt but does not author or support the content, so questions about a lab go to its owner.',
    labIds: ['ibm-low-code-orchestration','modern-network-observability'],
  },
];
