# Changelog

## 0.2.0

Initial release for extension clients using Kora's published, actor-scoped contracts.

- Export generated Engine v2 TypeScript contracts and runtime validators.
- Add capability discovery and typed human request and durable workflow methods.
- Add immutable scoped clients for actor-filtered catalogs, published queries and projections, domain operations, execution receipts, and lookup by operation/idempotency key.
- Retain supporting-record CRUD only for records the Engine explicitly permits.
- Add contract fixtures and executable extension conformance examples for authorization denials and uncertain-outcome recovery.

The Engine remains responsible for authorization, provider selection, and business invariants. Optional APIs require the corresponding Engine capability; older servers are treated as not supporting those features.
