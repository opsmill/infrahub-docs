---
title: Add a network segment
description: Create a VRF, VLAN, and SVI on a fabric using the service portal.
audience: user
sidebar_position: 1
---

# Add a network segment

Add a VLAN and SVI under an existing or new VRF for an EVPN tenant. The portal creates a branch from the default branch and opens a proposed change for review.

Prerequisites:

- A running stack with seed data loaded ([Quick Start](../quick-start.md)).
- A provisioned fabric with devices and artifacts ([Provision Your First Fabric](../provision-first-fabric.md)).
- At least one EVPN tenant. If none exist, create one using [Create a Tenant](./create-tenant.md) first.

## Open the service portal

Navigate to **`http://localhost:8501`** on a local stack. In the [public sandbox](../public-sandbox.md), open the [Service Catalog](https://portal-demo-arista-avd.opsmill.app) instead. From the sidebar, open **Add Network Segment**.

## Review and submit the request

1. Select the **Fabric** and **EVPN tenant**. If the tenant is shared across fabrics, the review shows each fabric in scope.
2. Enter a **Segment name**, **VLAN ID**, and an IPv4 **Gateway IP (CIDR)**, such as `10.10.100.1/24`. Select the **Layer 2 domain** for the VLAN.
3. Choose **Use existing VRF** and select a VRF in the tenant, or choose **Create VRF** and enter its name and VNI.
4. Select **Review change**. Check the VLAN, gateway, VRF, and branch information. Select **Edit details** to make corrections.
5. Select **Create proposed change**. The portal creates the VLAN and SVI on the new branch, adds a VRF if requested, and starts AVD generation.
6. The portal opens **Requests**. Follow the AVD generator runs, proposed change checks, and review status there. The detail page refreshes automatically and can be reopened from **Requests** in the sidebar.
7. Select **Open proposed change** to inspect the config diff and review the change in Infrahub. If a run needs attention, expand **Infrahub task details** to find its task ID.

## Review and merge

In the proposed change:

1. Inspect the **Data** tab — check the VLAN and SVI, plus the VRF if you created one.
2. Inspect the **Artifacts** tab — the AVD EOS configurations for devices on the target fabric should have updated to include the new VLAN, VRF, and SVI.
3. Approve and **Merge** when the updated configs look correct.

Once merged, the segment exists on `main`, and Ansible inventories built from Infrahub include the new config on the next deployment.

## If the service portal is unavailable

You can do the same workflow in the Infrahub UI by creating the objects manually on a branch:

1. Create a branch.
2. Create an `IpamVLAN` on the target L2 domain.
3. Create an `IpamVRF` under the target tenant.
4. Create an `EvpnSvi` linking the two, with the gateway IP.
5. Run **`generate-avd-device-hostvar`** (per device) and **`generate-avd-device-structured-config`** (per fabric) from **Actions → Generator definitions**.
6. Create a proposed change from the branch.

See also [Common Issues](../troubleshooting.md) if a step fails.

## Source

Service-portal implementation: [`service_catalog/pages/1_Create_Segment.py`](https://github.com/opsmill/infrahub-arista-avd/blob/main/service_catalog/pages/1_Create_Segment.py).
