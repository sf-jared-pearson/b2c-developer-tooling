# Check ID Alignment Review

## Verdict

The explicit identifier mapping is complete: all 59 registered code definitions map to 58 spreadsheet rows. There are no code-only definitions. The spreadsheet contains 221 check rows, of which 163 are spreadsheet-only under the matching rule below. Identifier alignment does not establish identical behavior; four important semantic caveats are recorded below.

Historical review: the legacy mapping tables below preserve the original spreadsheet comparison. Validation IDs have since been removed; canonical error codes now identify checks throughout the SDK, reports, and CLI `--check` option.

This report records the identifier alignment implemented alongside it. Constants, error codes, references, tests, and documentation were updated; validation IDs, check behavior, and spreadsheet content were not changed at the time of that review.

## Scope and Method

- Reviewed the current working-tree version of `packages/b2c-tooling-sdk/src/operations/agentic-search-readiness/check-definitions.ts`, including its in-progress constant and error-code renames, rather than the committed version.
- Read and exported the `Checks` tab. Row 1 is blank, row 2 contains headers, and rows 3 through 223 contain 221 check rows. Reading rows 224 through 1024 returned no data. The sheet's allocated grid size is not its check count.
- Compared each code `validationId` with column `ID` and the individual comma-separated tokens in `Alternate Check IDs (To Be Deprecated)`, trimming token whitespace and retaining exact case. All 59 matches are explicit `validationId` tokens in the alternate-ID column; none requires a direct primary-ID match.
- Did not match by titles, fuzzy similarity, case folding, shared legacy error aliases, or transitive alias relationships. Similar behavior alone does not move a row into the overlap set.
- The resulting constant and error code in the overlap table are the values in the reviewed file. Normally these use the spreadsheet ID in uppercase and unchanged form respectively; the two description exceptions are intentional.
- Absolute sheet row numbers are used throughout. Spreadsheet-only IDs and alternate tokens retain their spelling and case. Titles and operational columns are omitted to avoid reproducing internal context. A dash in the alternate-ID column means the cell is empty, not an alias.
- The spreadsheet source URL and title are intentionally omitted. This report is an identifier inventory, not a claim that the other 163 checks should be implemented, nor a semantic equivalence audit of all 59 matches.

## Counts

| Measure | Count |
| --- | ---: |
| Spreadsheet check rows with IDs | 221 |
| Registered code definitions | 59 |
| Code definitions with explicit spreadsheet matches | 59 |
| Distinct overlapping spreadsheet rows | 58 |
| Spreadsheet-only rows | 163 |
| Code-only definitions | 0 |

Reconciliation: `58 + 163 = 221` spreadsheet rows; `59 + 0 = 59` code definitions. The one-row difference is row 11, `content_description_coverage`, which explicitly lists both `SRC-CONTENT-SHORT` and `SRC-CONTENT-LONG`. These are two code definitions matching one sheet row, not an unmatched definition or a duplicated sheet record.

## Complete Overlap

There are 59 entries below, in code registration order, representing 58 distinct sheet rows. Validation IDs are preserved. Constants and error codes reflect the latest reviewed definitions.

| Validation ID | Sheet Row | Spreadsheet ID | Resulting Constant | Error Code |
| --- | ---: | --- | --- | --- |
| `SRC-CONTENT-REPEATED-NAME` | 13 | `description_equals_name` | `DESCRIPTION_EQUALS_NAME` | `description_equals_name` |
| `SRC-CONTENT-PLACEHOLDER` | 14 | `content_placeholder` | `CONTENT_PLACEHOLDER` | `content_placeholder` |
| `SRC-CONTENT-MEDIA-ONLY` | 15 | `content_media_only` | `CONTENT_MEDIA_ONLY` | `content_media_only` |
| `SRC-ID-EMPTY` | 3 | `missing_id` | `MISSING_ID` | `missing_id` |
| `SRC-ID-WHITESPACE` | 4 | `invalid_id_format` | `INVALID_ID_FORMAT` | `invalid_id_format` |
| `SRC-ID-DUPLICATE` | 9 | `id_duplicate` | `ID_DUPLICATE` | `id_duplicate` |
| `SRC-ATTR-TYPE` | 57 | `invalid_numeric_type` | `INVALID_NUMERIC_TYPE` | `invalid_numeric_type` |
| `SRC-ATTR-ALLOWED` | 58 | `attribute_value_not_allowed` | `ATTRIBUTE_VALUE_NOT_ALLOWED` | `attribute_value_not_allowed` |
| `SRC-ATTR-BOUNDS` | 59 | `attribute_value_out_of_bounds` | `ATTRIBUTE_VALUE_OUT_OF_BOUNDS` | `attribute_value_out_of_bounds` |
| `SRC-ATTR-PATTERN` | 60 | `attribute_value_pattern_mismatch` | `ATTRIBUTE_VALUE_PATTERN_MISMATCH` | `attribute_value_pattern_mismatch` |
| `SRC-ATTR-REQUIRED` | 61 | `attribute_required_missing` | `ATTRIBUTE_REQUIRED_MISSING` | `attribute_required_missing` |
| `SRC-CONFIG-REFINEMENT` | 44 | `config_refinement_invalid` | `CONFIG_REFINEMENT_INVALID` | `config_refinement_invalid` |
| `SRC-CONFIG-SORT` | 50 | `config_sort_invalid` | `CONFIG_SORT_INVALID` | `config_sort_invalid` |
| `SRC-CONFIG-SORT-REFERENCE` | 52 | `config_sort_reference` | `CONFIG_SORT_REFERENCE` | `config_sort_reference` |
| `SRC-FLAG-ONLINE` | 62 | `flag_online_invalid_bool` | `FLAG_ONLINE_INVALID_BOOL` | `flag_online_invalid_bool` |
| `SRC-FLAG-SEARCHABLE` | 63 | `flag_searchable_invalid_bool` | `FLAG_SEARCHABLE_INVALID_BOOL` | `flag_searchable_invalid_bool` |
| `SRC-LINK-SELF` | 80 | `link_self_reference` | `LINK_SELF_REFERENCE` | `link_self_reference` |
| `SRC-LINK-DUPLICATE` | 81 | `link_duplicate_reference` | `LINK_DUPLICATE_REFERENCE` | `link_duplicate_reference` |
| `SRC-LINK-CYCLE` | 82 | `variation_graph_cycle` | `VARIATION_GRAPH_CYCLE` | `variation_graph_cycle` |
| `SRC-LINK-VARIANT-MISSING` | 78 | `orphan_variant` | `ORPHAN_VARIANT` | `orphan_variant` |
| `SRC-LINK-COMPONENT-MISSING` | 83 | `link_component_missing` | `LINK_COMPONENT_MISSING` | `link_component_missing` |
| `SRC-CATEGORY-DUPLICATE` | 84 | `category_duplicate` | `CATEGORY_DUPLICATE` | `category_duplicate` |
| `SRC-CATEGORY-UNKNOWN` | 85 | `category_unknown` | `CATEGORY_UNKNOWN` | `category_unknown` |
| `SRC-CATEGORY-PRODUCT-UNKNOWN` | 86 | `category_product_unknown` | `CATEGORY_PRODUCT_UNKNOWN` | `category_product_unknown` |
| `SRC-CATEGORY-REQUIRED` | 16 | `category_missing_unknown` | `CATEGORY_MISSING_UNKNOWN` | `category_missing_unknown` |
| `SRC-CONTENT-NAME` | 10 | `product_name_missing` | `PRODUCT_NAME_MISSING` | `product_name_missing` |
| `SRC-CONTENT-SHORT` | 11 | `content_description_coverage` | `CONTENT_SHORT_DESCRIPTION_COVERAGE` | `content_short_description_coverage` |
| `SRC-CONTENT-LONG` | 11 | `content_description_coverage` | `CONTENT_LONG_DESCRIPTION_COVERAGE` | `content_long_description_coverage` |
| `SRC-IMAGE-REQUIRED` | 23 | `missing_image_url` | `MISSING_IMAGE_URL` | `missing_image_url` |
| `SRC-IMAGE-PATH` | 24 | `image_bad_scheme` | `IMAGE_BAD_SCHEME` | `image_bad_scheme` |
| `SRC-IMAGE-COMPATIBILITY` | 25 | `image_missing_extension` | `IMAGE_MISSING_EXTENSION` | `image_missing_extension` |
| `SRC-SORT-VALUES` | 46 | `sort_attr_missing` | `SORT_ATTR_MISSING` | `sort_attr_missing` |
| `SRC-ID-INTERNAL-WHITESPACE` | 5 | `id_whitespace` | `ID_WHITESPACE` | `id_whitespace` |
| `SRC-ID-EMOJI` | 6 | `id_emoji` | `ID_EMOJI` | `id_emoji` |
| `SRC-ID-CONTROL` | 7 | `id_control_char` | `ID_CONTROL_CHAR` | `id_control_char` |
| `SRC-ID-NON-ASCII` | 8 | `id_non_ascii` | `ID_NON_ASCII` | `id_non_ascii` |
| `SRC-INV-001` | 99 | `inventory_duplicate_records` | `INVENTORY_DUPLICATE_RECORDS` | `inventory_duplicate_records` |
| `SRC-INV-002` | 100 | `inventory_missing_id` | `INVENTORY_MISSING_ID` | `inventory_missing_id` |
| `SRC-INV-003` | 101 | `invalid_quantity_type` | `INVALID_QUANTITY_TYPE` | `invalid_quantity_type` |
| `SRC-INV-004` | 102 | `inventory_availability_invalid_bool` | `INVENTORY_AVAILABILITY_INVALID_BOOL` | `inventory_availability_invalid_bool` |
| `SRC-INV-005` | 89 | `inventory_empty_blackout` | `INVENTORY_EMPTY_BLACKOUT` | `inventory_empty_blackout` |
| `SRC-PRICE-001` | 107 | `negative_price` | `NEGATIVE_PRICE` | `negative_price` |
| `SRC-PRICE-002` | 109 | `price_tier_qty_invalid` | `PRICE_TIER_QTY_INVALID` | `price_tier_qty_invalid` |
| `SRC-PRICE-003` | 110 | `price_currency_invalid` | `PRICE_CURRENCY_INVALID` | `price_currency_invalid` |
| `SRC-PRICE-004` | 111 | `price_duplicate_entry` | `PRICE_DUPLICATE_ENTRY` | `price_duplicate_entry` |
| `SRC-PRICE-005` | 112 | `price_parent_cycle` | `PRICE_PARENT_CYCLE` | `price_parent_cycle` |
| `SRC-PRICE-006` | 113 | `price_parent_missing` | `PRICE_PARENT_MISSING` | `price_parent_missing` |
| `SRC-PRICE-008` | 115 | `price_base_qty_one_missing` | `PRICE_BASE_QTY_ONE_MISSING` | `price_base_qty_one_missing` |
| `SRC-VAR-DEFINITION` | 72 | `variation_definition_invalid` | `VARIATION_DEFINITION_INVALID` | `variation_definition_invalid` |
| `SRC-VAR-VALUE-MISSING` | 73 | `variation_value_missing` | `VARIATION_VALUE_MISSING` | `variation_value_missing` |
| `SRC-VAR-VALUE-INVALID` | 74 | `variation_value_invalid` | `VARIATION_VALUE_INVALID` | `variation_value_invalid` |
| `SRC-VAR-COMBINATION-DUPLICATE` | 75 | `variation_combination_duplicate` | `VARIATION_COMBINATION_DUPLICATE` | `variation_combination_duplicate` |
| `SRC-VAR-GROUP-MISMATCH` | 76 | `variation_group_mismatch` | `VARIATION_GROUP_MISMATCH` | `variation_group_mismatch` |
| `SRC-ACTIVATION-DATE` | 117 | `activation_date_invalid` | `ACTIVATION_DATE_INVALID` | `activation_date_invalid` |
| `SRC-ACTIVATION-ORDER` | 118 | `activation_order_invalid` | `ACTIVATION_ORDER_INVALID` | `activation_order_invalid` |
| `SRC-ACTIVATION-TIMING` | 119 | `activation_timing_excluded` | `ACTIVATION_TIMING_EXCLUDED` | `activation_timing_excluded` |
| `SRC-PRICE-ACTIVATION-FLAG` | 120 | `price_activation_flag_invalid` | `PRICE_ACTIVATION_FLAG_INVALID` | `price_activation_flag_invalid` |
| `SRC-PRICE-ACTIVATION-DATE` | 121 | `price_activation_date_invalid` | `PRICE_ACTIVATION_DATE_INVALID` | `price_activation_date_invalid` |
| `SRC-PRICE-ACTIVATION-ORDER` | 122 | `price_activation_order_invalid` | `PRICE_ACTIVATION_ORDER_INVALID` | `price_activation_order_invalid` |

## Mapping Caveats

### Description Exceptions

Row 11 explicitly maps both description validation IDs to `content_description_coverage`. Preserve the requested split: `SRC-CONTENT-SHORT` uses `CONTENT_SHORT_DESCRIPTION_COVERAGE` / `content_short_description_coverage`; `SRC-CONTENT-LONG` uses `CONTENT_LONG_DESCRIPTION_COVERAGE` / `content_long_description_coverage`. Do not collapse them to one code definition or one error code. See `check-definitions.ts:550-594` in the source directory identified above.

### Price Semantics

`SRC-PRICE-001` maps explicitly to row 107, `negative_price`, but the code checks missing product IDs and malformed numeric amount/percentage values. Its behavior is broader/different than the spreadsheet's negative-price label, and it does not implement a numeric-less-than-zero test in this block. A valid zero is not missing, and a parseable negative value alone is not flagged by this check. Retain the mapping without interpreting the new name as changed behavior. Evidence: `packages/b2c-tooling-sdk/src/operations/agentic-search-readiness/inventory-checks.ts:363-393` and `check-definitions.ts:871-889`.

### Attribute Semantics

`SRC-ATTR-TYPE` maps explicitly to row 57, `invalid_numeric_type`, but it is not numeric-only. The implementation validates declared types, including email, and single-valued/multiple-selection constraints. The narrower error-code name must not be taken as restricting the existing checks or as implementing the separate spreadsheet-only boolean/date checks. Evidence: `packages/b2c-tooling-sdk/src/operations/agentic-search-readiness/attribute-checks.ts:917-986` and `check-definitions.ts:133-151`.

### Image Semantics

`SRC-IMAGE-PATH` maps explicitly to row 24, `image_bad_scheme`. The sheet label includes relative URLs, but native relative image paths are still accepted by the code. This checks malformed explicit references, not asset existence, reachability, or an absolute-HTTP-only requirement. In particular, row 193, `image_url_relative_path`, remains spreadsheet-only. Evidence: `check-definitions.ts:619-641` and `packages/b2c-tooling-sdk/src/operations/agentic-search-readiness/catalog-checks.ts:1232-1252`.

### Relationship Direction

`SRC-LINK-VARIANT-MISSING` maps explicitly to row 78, `orphan_variant`. The sheet describes a missing parent, whereas the implementation checks a product's referenced variant or variation-group target against supplied product definitions. It detects a missing referenced child/group, not a variant's missing parent. Do not reverse the traversal to fit the new name. Evidence: `packages/b2c-tooling-sdk/src/operations/agentic-search-readiness/catalog-checks.ts:797` and `catalog-checks.ts:1050-1071`, plus `check-definitions.ts:406-424`.

### No Transitive Matching

Shared alternate IDs do not expand the overlap. For example, row 9 contains `SRC-ID-DUPLICATE` and `ERR-DD-001`, while row 194 contains `ERR-DD-001` but not `SRC-ID-DUPLICATE`. Only row 9 matches that code definition. Similarly, row 186 remains spreadsheet-only despite sharing `ERR-CD-001` with row 16, and row 196 remains spreadsheet-only despite sharing `ERR-RF-001` with row 10. Preserve these rows for separate review rather than silently treating them as implemented.

## Complete Spreadsheet-Only List

All 163 rows below lack an explicit code `validationId` in their primary or alternate IDs. They are ordered by absolute sheet row. This classification is strictly about the 59 definitions reviewed, not whether some other system implements a similarly named check. Alternate IDs are reproduced in full, including case and repeated primary-ID tokens.

| Sheet Row | Spreadsheet ID | Alternate Check IDs (To Be Deprecated) |
| ---: | --- | --- |
| 12 | `content_custom_required` | `SRC-CONTENT-CUSTOM` |
| 17 | `locale_over_limit` | `locale.over_limit` |
| 18 | `locale_incomplete_severe` | `locale.incomplete_severe` |
| 19 | `locale_incomplete_minor` | `locale.incomplete_minor` |
| 20 | `locale_undeclared` | `locale.undeclared` |
| 21 | `locale_fallback_unresolved` | `locale.fallback_unresolved` |
| 22 | `locale_site_required` | `SRC-LOCALE-SITE` |
| 26 | `image_broken_url` | `image.dead_link, ERR-IU-010` |
| 27 | `image_host_unreachable` | `image.unreachable, ERR-IU-011` |
| 28 | `image_bot_blocked` | `image.bot_blocked` |
| 29 | `image_ssl_error` | `ERR-IU-012` |
| 30 | `placeholder_image` | `ERR-IU-005` |
| 31 | `variant_image_not_rolled_up` | `ERR-IU-006` |
| 32 | `facet_dead_no_data` | `facet.no_coverage, SRC-FACET-VALUES, unconfigured_facet_detection` |
| 33 | `facet_low_coverage` | `facet.low_coverage` |
| 34 | `facet_unsupported_bucket_type` | `facet.unsupported_bucket_type` |
| 35 | `facet_type_mismatch` | `facet.type_mismatch, facet_type_validation` |
| 36 | `facet_free_text` | `facet.free_text` |
| 37 | `facet_duplicate_name` | `facet.duplicate_name` |
| 38 | `facet_scope_deep_only` | `facet.scope_deep_only` |
| 39 | `facet_value_skewed` | `facet.value_skew, facet_value_distribution` |
| 40 | `facet_not_in_config` | `facet.not_in_generated` |
| 41 | `facet_extra_in_config` | `facet.extra_in_generated` |
| 42 | `facet_missing_presentation` | `facet.missing_presentation` |
| 43 | `facet_missing_type_mapping` | `facet.missing_type_mapping` |
| 45 | `config_facet_required` | `SRC-CONFIG-FACET-REQUIRED` |
| 47 | `sort_field_empty` | `sort.attr_unpopulated` |
| 48 | `sort_low_coverage` | `sort.low_coverage` |
| 49 | `sort_datatype_mismatch` | `sort.datatype_mismatch, sort_field_format` |
| 51 | `config_sort_missing` | `SRC-CONFIG-SORT-REQUIRED` |
| 53 | `identifier_id_fields_unconfigured` | `identifier.id_fields_unconfigured` |
| 54 | `identifier_id_fields_unpopulated` | `identifier.id_fields_unpopulated` |
| 55 | `attribute_id_restricted_chars` | `attribute.id_restricted_chars` |
| 56 | `attribute_id_sanitized_collision` | `attribute.id_sanitize_collision` |
| 64 | `attribute_invalid_bool` | `ERR-DT-004` |
| 65 | `invalid_date_format` | `ERR-DT-003` |
| 66 | `missing_column` | `ERR-RF-005` |
| 67 | `flag_inconsistency` | `catalog.searchable_not_online` |
| 68 | `catalog_unsupported_type` | `catalog.unsupported_type` |
| 69 | `variation_skeleton` | `catalog.variation_skeleton` |
| 70 | `catalog_size_drop` | `ERR-RC-001` |
| 71 | `catalog_size_spike` | `ERR-RC-002` |
| 77 | `missing_parent_id` | `ERR-RF-003` |
| 79 | `variation_parent_ratio_shift` | `ERR-VP-001, ERR-VP-002, variant_fanout, rows_per_master` |
| 87 | `category_distribution_shift` | `ERR-CD-002` |
| 88 | `inventory_not_provided` | `inventory.not_provided` |
| 90 | `inventory_coverage_severe` | `inventory.coverage_severe, SRC-INV-006, inventory_coverage` |
| 91 | `inventory_coverage_minor` | `inventory.coverage_minor` |
| 92 | `inventory_unusable_for_catalog` | `inventory.unusable_for_catalog, SRC-INV-007` |
| 93 | `inventory_orphan` | `inventory.orphan` |
| 94 | `inventory_stocked_but_inactive` | `inventory.inactive_stocked` |
| 95 | `inventory_negative_ats` | `inventory.negative_ats` |
| 96 | `inventory_null_stock` | `inventory.missing_ats` |
| 97 | `inventory_default_instock_true` | `inventory.default_instock_true` |
| 98 | `inventory_perpetual_records` | `inventory.perpetual_records` |
| 103 | `price_coverage_none` | `price.none, ERR-PM-001, ERR-PD-001` |
| 104 | `price_coverage_partial` | `price.partial, ERR-FC-003` |
| 105 | `null_price_in_pricemap` | `ERR-PM-002` |
| 106 | `zero_price` | `ERR-PM-003` |
| 108 | `median_price_shift` | `ERR-PD-002` |
| 114 | `price_currency_wrong` | `SRC-PRICE-007` |
| 116 | `price_pricebook_unassigned` | `SRC-PRICE-009` |
| 123 | `price_activation_timing_excluded` | `SRC-PRICE-ACTIVATION-TIMING` |
| 124 | `encoding_mojibake` | `ERR-EM-001` |
| 125 | `input_unreadable` | `INPUT-001` |
| 126 | `content_uninformative_value` | `content.uninformative_value, field_value_readability, internal_tokens` |
| 127 | `wrong_language_detected` | `locale.wrong_language, locale_validation` |
| 128 | `id_identity_drift` | `id.identity_drift` |
| 129 | `image_vision_limits` | `image.vision_limits` |
| 130 | `price_pricebook_completion` | `price.pricebook_completion, primary_pricebook_coverage` |
| 131 | `sale_price_missing` | `price.sale_price, price_config_validation` |
| 132 | `config_drift_deploy_flags` | `config.drift_deploy_flags, config_column_validation` |
| 133 | `catalog_seller_coverage` | `catalog.seller_coverage` |
| 134 | `activity_id_join_rate` | `activity.id_join_rate, catalog_resolution` |
| 135 | `activity_feed_freshness` | `activity.feed_freshness, temporal_consistency, source_table_coverage` |
| 136 | `activity_per_product_coverage` | `activity.per_product_coverage` |
| 137 | `searchable_field_low_coverage` | `searchable_attribute_coverage` |
| 138 | `embed_field_low_coverage` | `embed_field_coverage` |
| 139 | `searchable_parent_low_coverage` | `searchable_attribute_parent_coverage` |
| 140 | `identifier_style_sku_coverage` | `style_sku_coverage` |
| 141 | `catalog_system_record` | `system_record_detection` |
| 142 | `availability_flag_mismatch` | `availability_flag_consistency` |
| 143 | `availability_flag_distribution` | `availability_flag_analysis` |
| 144 | `parents_dropped_by_inventory` | `inventory_dropped_parents` |
| 145 | `low_served_share` | `served_share` |
| 146 | `content_text_field_coverage` | `text_field_coverage` |
| 147 | `html_strip_artifacts` | `html_strip_artifacts` |
| 148 | `content_duplicate_fields` | `duplicate_field_content` |
| 149 | `catalog_product_type_collision` | `product_type_collision` |
| 150 | `gender_contradiction` | `gender_contradiction` |
| 151 | `category_quality` | `category_quality` |
| 152 | `activity_source_validation` | `activity_source_data_validation` |
| 153 | `activity_locale_validation` | `activity_locale_validation` |
| 154 | `activity_region_validation` | `activity_region_validation` |
| 155 | `activity_timestamp_validation` | `activity_timestamp_validation` |
| 156 | `activity_row_count_validation` | `activity_row_count_validation` |
| 157 | `activity_schema_validation` | `activity_schema_validation` |
| 158 | `activity_data_quality` | `activity_data_quality` |
| 159 | `custom_system_attrID_collision` | - |
| 160 | `promotion_refinement` | - |
| 161 | `content_value_code_like` | `ERR-FVR-001, CODE_LIKE_VALUES` |
| 162 | `content_value_hex_color` | `ERR-FVR-002, HEX_COLOR_VALUES` |
| 163 | `content_value_json_blob` | `ERR-FVR-003, JSON_CODED_VALUES` |
| 164 | `content_value_placeholder_dominant` | `ERR-IT-001, PLACEHOLDER_VALUE_DOMINANT` |
| 165 | `content_value_internal_pattern` | `ERR-IT-002, INTERNAL_PATTERN_DETECTED` |
| 166 | `system_record_gift_card` | `ERR-SRD-001, SYSTEM_RECORD_GIFT_CARD` |
| 167 | `system_record_protection_plan` | `ERR-SRD-002, SYSTEM_RECORD_PROTECTION_PLAN` |
| 168 | `system_record_cms_content` | `ERR-SRD-003, SYSTEM_RECORD_CMS_CONTENT` |
| 169 | `system_record_placeholder` | `ERR-SRD-004, SYSTEM_RECORD_PLACEHOLDER` |
| 170 | `system_record_other` | `ERR-SRD-005, SYSTEM_RECORD_OTHER` |
| 171 | `style_without_skus` | `ERR-SSC-001, STYLE_WITHOUT_SKUS` |
| 172 | `sku_without_style` | `ERR-SSC-002, SKU_WITHOUT_STYLE` |
| 173 | `style_sku_mismatch` | `ERR-SSC-003, STYLE_SKU_MISMATCH` |
| 174 | `parent_facet_empty` | `ERR-SAP-001, PARENT_FACET_EMPTY` |
| 175 | `parent_facet_low_coverage` | `ERR-SAP-002, PARENT_FACET_LOW_COVERAGE` |
| 176 | `parent_sort_empty` | `ERR-SAP-003, PARENT_SORT_EMPTY` |
| 177 | `sort_value_invalid_numeric` | `ERR-SF-001, SORT_FIELD_INVALID_NUMERIC` |
| 178 | `sort_value_invalid_date` | `ERR-SF-002, SORT_FIELD_INVALID_DATE` |
| 179 | `sort_value_invalid_rank` | `ERR-SF-003, SORT_FIELD_INVALID_RANK` |
| 180 | `category_merchandising` | `ERR-CQ-001, MERCHANDISING_CATEGORY` |
| 181 | `category_dominant_non_department` | `ERR-CQ-002, DOMINANT_NON_DEPARTMENT` |
| 182 | `category_unknown_high` | `ERR-CQ-003, UNKNOWN_CATEGORY_HIGH` |
| 183 | `availability_flag_effectively_unused` | `ERR-AFA-001, FLAG_EFFECTIVELY_UNUSED` |
| 184 | `availability_or_vs_and_gap` | `ERR-AFA-002, OR_SERVES_MUCH_MORE_THAN_AND` |
| 185 | `offline_master_online_variants` | `ERR-AFA-003, OFFLINE_MASTER_ONLINE_VARIANTS` |
| 186 | `category_assignment_missing` | `ERR-CD-001, MISSING_CATEGORY` |
| 187 | `category_assignment_unknown` | `ERR-CD-002, UNKNOWN_CATEGORY` |
| 188 | `content_duplicate_field_values` | `ERR-DFC-001, DUPLICATE_FIELD_CONTENT` |
| 189 | `content_camelcase_snake_twins` | `ERR-DFC-002, CAMELCASE_SNAKE_TWINS` |
| 190 | `product_type_collision_detected` | `ERR-PTC-001, PRODUCT_TYPE_COLLISION` |
| 191 | `product_type_config_wrong_column` | `ERR-PTC-002, CONFIG_REFERENCES_WRONG_COLUMN` |
| 192 | `image_url_invalid_format` | `ERR-IF-002, INVALID_URL_FORMAT` |
| 193 | `image_url_relative_path` | `ERR-IF-003, RELATIVE_PATH` |
| 194 | `id_duplicate_variant` | `ERR-DD-001, DUPLICATE_VARIANT_ID` |
| 195 | `id_duplicate_product_variant_combo` | `ERR-DD-002, DUPLICATE_PRODUCT_VARIANT_COMBO` |
| 196 | `name_missing` | `ERR-RF-001, MISSING_NAME` |
| 197 | `name_missing_primary_locale` | `ERR-RF-012, MISSING_PRIMARY_LOCALE_NAME` |
| 198 | `description_missing_primary_locale_short` | `ERR-RF-013, MISSING_PRIMARY_LOCALE_SHORT_DESC` |
| 199 | `description_missing_primary_locale_long` | `ERR-RF-014, MISSING_PRIMARY_LOCALE_LONG_DESC` |
| 200 | `id_format_invalid_any` | `ERR-DT-005, INVALID_ID_FORMAT` |
| 201 | `product_type_missing` | `ERR-RF-006, MISSING_PRODUCT_TYPE` |
| 202 | `product_type_invalid` | `ERR-RF-007, INVALID_PRODUCT_TYPE` |
| 203 | `online_flag_missing` | `ERR-RF-008, MISSING_ONLINE_FLAG` |
| 204 | `product_offline` | `ERR-RF-009, PRODUCT_OFFLINE` |
| 205 | `variant_multi_parent` | `ERR-RF-016, MULTI_PARENT_VARIANT` |
| 206 | `parent_variant_flag_mismatch` | `ERR-RF-018, PARENT_VARIANT_FLAG_MISMATCH` |
| 207 | `products_unavailable` | `ERR-RF-020, PRODUCTS_UNAVAILABLE` |
| 208 | `searchable_field_missing_column` | `ERR-SA-001, SEARCHABLE_FIELD_MISSING_COLUMN` |
| 209 | `embed_field_missing_column` | `ERR-EF-001, EMBED_FIELD_MISSING_COLUMN` |
| 210 | `inventory_zero_stock` | `ERR-IC-003, INVENTORY_ZERO_STOCK` |
| 211 | `primary_pricebook_not_found` | `ERR-PP-004, PRIMARY_PRICEBOOK_NOT_FOUND` |
| 212 | `facet_low_cardinality` | `ERR-FVD-002, FACET_LOW_CARDINALITY` |
| 213 | `embed_word_count_excessive` | `ERR-VF-003, EMBED_WORD_COUNT_EXCESSIVE` |
| 214 | `llm_image_availability_low` | `ERR-LIA-001, LOW_LLM_IMAGE_AVAILABILITY` |
| 215 | `variant_attributes_lost` | `ERR-LV-005, VARIANT_ATTRIBUTES_LOST` |
| 216 | `facet_count_excessive` | `ERR-CCV-004, FACET_COUNT_EXCESSIVE` |
| 217 | `derived_prices_missing` | `ERR-PCV-002, NO_DERIVED_PRICES` |
| 218 | `sort_uses_empty_price` | `ERR-PCV-001, SORT_USES_EMPTY_PRICE` |
| 219 | `locale_suffix_coverage_gap` | `ERR-LV-001, LOCALE_SUFFIX_COVERAGE_GAP` |
| 220 | `vgroup_master_conflict` | `ERR-VGC-002, VGROUP_MASTER_CONFLICT` |
| 221 | `image_broken_url_any` | `ERR-IU-010, BROKEN_URL` |
| 222 | `image_host_unreachable_any` | `ERR-IU-011, HOST_UNREACHABLE` |
| 223 | `non_catalog_script` | `ERR-LV-003, NON_CATALOG_SCRIPT` |

## Complete Code-Only List

None. Every one of the 59 registered `validationId` values has an explicit alternate-ID match, including both description exceptions.

## Verification Limits

This review verifies identifier correspondence and the noted implementation caveats, not full behavioral parity with the spreadsheet. No lint, typecheck, or test suite was run because this task creates only this local review report and does not modify executable code or shipped documentation. Existing concurrent source and test changes were left untouched. The definitions are a working-tree snapshot and should be rechecked if another edit changes constants, error codes, validation IDs, or registration after this review.
