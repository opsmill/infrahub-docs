---
title: Regenerate a fabric
description: Use the Fabric Design page to inspect and re-run the generator chain for a fabric.
audience: user
sidebar_position: 4
---

# Regenerate a fabric

The Fabric Design page in the service portal is the interactive view of a fabric. From it you can inspect the topology and cabling, see fabric settings and EVPN tenants, and request regeneration of the fabric, including its devices, cabling, hostvars, and structured configs.

## Open the fabric design page

Navigate to **`http://localhost:8501`** on a local stack. In the [public sandbox](../public-sandbox.md), open the [Service Catalog](https://portal-demo-arista-avd.opsmill.app) instead. On Home, select **Explore fabric**, or select **Fabric Design** in the sidebar.

## Pick branch and fabric

Select **Viewing branch** in the sidebar and choose a **Fabric**. To inspect a proposed change, select its branch. To start a new regeneration, select the default branch so the portal can create a change branch from it.

## Explore the fabric

| View | What it shows |
|------|---------------|
| **Design topology** | Planned fabric hierarchy, including pods and racks. |
| **Cabling topology** | Physical links between devices. |
| **Fabric settings** | Underlay and overlay protocols, MTU, and spanning-tree configuration. |
| **EVPN tenants** | Associated tenants, their VRFs and SVIs, and their L2 VLANs. |

## Regenerate the fabric

1. Open **Regenerate fabric** and confirm the fabric name.
2. Accept or edit the **Change branch prefix**. The portal adds a unique suffix.
3. Select **Request regeneration**.

The portal creates the change branch, starts the fabric generator, and opens a proposed change. Infrahub runs the remaining generators for pods, racks, hostvars, and structured configs. Check the task status before reviewing the generated output.

## What you get

When generation finishes, select **Review proposed change** to inspect the output in Infrahub:

- New or updated devices (if the fabric had none, or if pods/racks have been added since the last generation).
- Updated cabling (if cabling changed).
- Updated AVD artifacts for every device and the fabric itself.

Review and merge as usual.

## When to regenerate a fabric

- After manually editing IP pools, fabric settings, or device templates that affect code paths in the generators.
- After a failed partial run where some generators didn't complete. Re-running is idempotent — existing devices and objects are upserted, not duplicated.
- After upgrading the PyAVD version, if the structured config output format has changed.

## Inspecting without regenerating

You don't need to regenerate to browse. Pick a branch and fabric and switch between views to answer questions like:

- "Is `Fabric-L3LS-MultiPod-A` cabled consistently across pods?" → **Cabling topology**.
- "Which tenants are on `Fabric-L3LS-MultiPod-B`?" → **EVPN tenants**.
- "What MTU is configured for the underlay?" → **Fabric settings**.

## If the service portal is unavailable

You can trigger the generator chain manually in the Infrahub UI:

1. Create a branch.
2. Open **Actions → Generator definitions**.
3. Run **`generate-fabric`** and select the fabric.
4. The chain cascades automatically via event triggers.
5. Create a proposed change from the branch.

See [Provision Your First Fabric](../provision-first-fabric.md) for a step-by-step walkthrough of the same chain.

## Source

Service-portal implementation: [`service_catalog/pages/4_Fabric_View.py`](https://github.com/opsmill/infrahub-arista-avd/blob/main/service_catalog/pages/4_Fabric_View.py).
