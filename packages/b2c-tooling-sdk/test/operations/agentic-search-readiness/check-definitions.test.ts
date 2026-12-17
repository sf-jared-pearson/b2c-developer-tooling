/*
 * Copyright (c) 2025, Salesforce, Inc.
 * SPDX-License-Identifier: Apache-2
 * For full license text, see the license.txt file in the repo root or http://www.apache.org/licenses/LICENSE-2.0
 */
import {expect} from 'chai';
import * as definitions from '../../../src/operations/agentic-search-readiness/check-definitions.js';
import {CHECK_DEFINITIONS} from '../../../src/operations/agentic-search-readiness/check-definitions.js';
import {runCatalogChecks} from '../../../src/operations/agentic-search-readiness/catalog-checks.js';
import {
  runInventoryChecks,
  runPricebookChecks,
} from '../../../src/operations/agentic-search-readiness/inventory-checks.js';
import {
  CheckResult,
  createCatalog,
  createDataset,
  createFinding,
  createProduct,
  type CheckDefinition,
} from '../../../src/operations/agentic-search-readiness/model.js';
import {GROUPS} from '../../../src/operations/agentic-search-readiness/priorities.js';
import {findingRows} from '../../../src/operations/agentic-search-readiness/reporting.js';

const STARTED_AT = new Date(Date.UTC(2026, 10, 17));
const CANONICAL_CODES: Record<string, string> = {
  'SRC-CONTENT-REPEATED-NAME': 'description_equals_name',
  'SRC-CONTENT-PLACEHOLDER': 'content_placeholder',
  'SRC-CONTENT-MEDIA-ONLY': 'content_media_only',
  'SRC-ID-EMPTY': 'missing_id',
  'SRC-ID-WHITESPACE': 'invalid_id_format',
  'SRC-ID-DUPLICATE': 'id_duplicate',
  'SRC-ATTR-TYPE': 'invalid_numeric_type',
  'SRC-ATTR-ALLOWED': 'attribute_value_not_allowed',
  'SRC-ATTR-BOUNDS': 'attribute_value_out_of_bounds',
  'SRC-ATTR-PATTERN': 'attribute_value_pattern_mismatch',
  'SRC-ATTR-REQUIRED': 'attribute_required_missing',
  'SRC-CONFIG-REFINEMENT': 'config_refinement_invalid',
  'SRC-CONFIG-SORT': 'config_sort_invalid',
  'SRC-CONFIG-SORT-REFERENCE': 'config_sort_reference',
  'SRC-FLAG-ONLINE': 'flag_online_invalid_bool',
  'SRC-FLAG-SEARCHABLE': 'flag_searchable_invalid_bool',
  'SRC-LINK-SELF': 'link_self_reference',
  'SRC-LINK-DUPLICATE': 'link_duplicate_reference',
  'SRC-LINK-CYCLE': 'variation_graph_cycle',
  'SRC-LINK-VARIANT-MISSING': 'orphan_variant',
  'SRC-LINK-COMPONENT-MISSING': 'link_component_missing',
  'SRC-CATEGORY-DUPLICATE': 'category_duplicate',
  'SRC-CATEGORY-UNKNOWN': 'category_unknown',
  'SRC-CATEGORY-PRODUCT-UNKNOWN': 'category_product_unknown',
  'SRC-CATEGORY-REQUIRED': 'category_missing_unknown',
  'SRC-CONTENT-NAME': 'product_name_missing',
  'SRC-CONTENT-SHORT': 'content_short_description_coverage',
  'SRC-CONTENT-LONG': 'content_long_description_coverage',
  'SRC-IMAGE-REQUIRED': 'missing_image_url',
  'SRC-IMAGE-PATH': 'image_bad_scheme',
  'SRC-IMAGE-COMPATIBILITY': 'image_missing_extension',
  'SRC-SORT-VALUES': 'sort_attr_missing',
  'SRC-ID-INTERNAL-WHITESPACE': 'id_whitespace',
  'SRC-ID-EMOJI': 'id_emoji',
  'SRC-ID-CONTROL': 'id_control_char',
  'SRC-ID-NON-ASCII': 'id_non_ascii',
  'SRC-INV-001': 'inventory_duplicate_records',
  'SRC-INV-002': 'inventory_missing_id',
  'SRC-INV-003': 'invalid_quantity_type',
  'SRC-INV-004': 'inventory_availability_invalid_bool',
  'SRC-INV-005': 'inventory_empty_blackout',
  'SRC-PRICE-001': 'negative_price',
  'SRC-PRICE-002': 'price_tier_qty_invalid',
  'SRC-PRICE-003': 'price_currency_invalid',
  'SRC-PRICE-004': 'price_duplicate_entry',
  'SRC-PRICE-005': 'price_parent_cycle',
  'SRC-PRICE-006': 'price_parent_missing',
  'SRC-PRICE-008': 'price_base_qty_one_missing',
  'SRC-VAR-DEFINITION': 'variation_definition_invalid',
  'SRC-VAR-VALUE-MISSING': 'variation_value_missing',
  'SRC-VAR-VALUE-INVALID': 'variation_value_invalid',
  'SRC-VAR-COMBINATION-DUPLICATE': 'variation_combination_duplicate',
  'SRC-VAR-GROUP-MISMATCH': 'variation_group_mismatch',
  'SRC-ACTIVATION-DATE': 'activation_date_invalid',
  'SRC-ACTIVATION-ORDER': 'activation_order_invalid',
  'SRC-ACTIVATION-TIMING': 'activation_timing_excluded',
  'SRC-PRICE-ACTIVATION-FLAG': 'price_activation_flag_invalid',
  'SRC-PRICE-ACTIVATION-DATE': 'price_activation_date_invalid',
  'SRC-PRICE-ACTIVATION-ORDER': 'price_activation_order_invalid',
};

function definitionFor(id: string): CheckDefinition {
  return CHECK_DEFINITIONS.get(id)!;
}

describe('operations/agentic-search-readiness/check-definitions', () => {
  describe('CheckDefinitionTests', () => {
    it('registers all 59 canonical error codes without changing validation IDs', () => {
      expect(
        Object.fromEntries([...CHECK_DEFINITIONS].map(([id, definition]) => [id, definition.errorCode])),
      ).to.deep.equal(CANONICAL_CODES);
      expect(CHECK_DEFINITIONS.size).to.equal(59);
    });

    it('exports each registered definition under its uppercase canonical error code', () => {
      for (const [id, code] of Object.entries(CANONICAL_CODES)) {
        expect(definitions, id).to.have.property(code.toUpperCase(), definitionFor(id));
      }
    });

    it('keeps every registered error code unique', () => {
      const codes = [...CHECK_DEFINITIONS.values()].map((definition) => definition.errorCode);
      expect(new Set(codes).size).to.equal(codes.length);
    });

    it('reports canonical error_code values for every registered check', () => {
      const rows = findingRows({
        checks: [...CHECK_DEFINITIONS.values()].map((definition) =>
          new CheckResult({definition, status: 'review', description: 'Observed finding'}).toJson(),
        ),
      });

      expect(Object.fromEntries(rows.map((row) => [row.validation_id, row.error_code]))).to.deep.equal(CANONICAL_CODES);
    });

    it('reports distinct canonical codes for short and long description coverage', () => {
      const checks = runCatalogChecks(
        createDataset({
          catalogs: [
            createCatalog({
              catalogId: 'store',
              source: 'catalog.xml',
              products: [createProduct({productId: 'sku', source: 'catalog.xml', catalogId: 'store'})],
            }),
          ],
        }),
      ).filter((check) => ['SRC-CONTENT-SHORT', 'SRC-CONTENT-LONG'].includes(check.validationId));
      const rows = findingRows({checks: checks.map((check) => check.toJson())});

      expect(Object.fromEntries(rows.map((row) => [row.validation_id, row.error_code]))).to.deep.equal({
        'SRC-CONTENT-SHORT': 'content_short_description_coverage',
        'SRC-CONTENT-LONG': 'content_long_description_coverage',
      });
    });

    it('JSON uses the result description instead of a summary', () => {
      const definition = definitionFor('SRC-CONTENT-REPEATED-NAME');
      const result = new CheckResult({
        definition,
        status: 'review',
        description: 'Observed repeated description',
      }).toJson();

      expect(result).to.have.property('description');
      expect(result.description).to.equal('Observed repeated description');
      expect(result).to.not.have.property('summary');
    });

    it('JSON has the check recommendation without finding actions', () => {
      const definition = definitionFor('SRC-CONTENT-REPEATED-NAME');
      const result = new CheckResult({
        definition,
        status: 'review',
        description: 'Repeated description',
        findings: [createFinding(['sku'], 1)],
      }).toJson();

      expect(result).to.have.property('recommendation');
      expect(result.recommendation).to.equal(
        'Review the description field in Business Manager. Update the description to include details about the product.',
      );
      expect(result).to.not.have.property('action');
      expect(result).to.not.have.property('owner');
      expect(result.findings).to.deep.equal([{examples: ['sku'], count: 1}]);
    });

    it('the pricebook currency check is not registered or emitted', () => {
      expect(CHECK_DEFINITIONS.has('SRC-PRICE-007')).to.equal(false);
      expect(
        new Set(runPricebookChecks(createDataset(), {startedAt: STARTED_AT}).map((check) => check.validationId)),
      ).to.not.include('SRC-PRICE-007');
    });

    it('the pricebook assignment check is not registered or emitted', () => {
      expect(CHECK_DEFINITIONS.has('SRC-PRICE-009')).to.equal(false);
      expect(
        new Set(runPricebookChecks(createDataset(), {startedAt: STARTED_AT}).map((check) => check.validationId)),
      ).to.not.include('SRC-PRICE-009');
    });

    it('the inventory coverage check is not registered or emitted', () => {
      expect(CHECK_DEFINITIONS.has('SRC-INV-006')).to.equal(false);
      expect(new Set(runInventoryChecks(createDataset()).map((check) => check.validationId))).to.not.include(
        'SRC-INV-006',
      );
    });

    it('the inventory assignment check is not registered or emitted', () => {
      expect(CHECK_DEFINITIONS.has('SRC-INV-007')).to.equal(false);
      expect(new Set(runInventoryChecks(createDataset()).map((check) => check.validationId))).to.not.include(
        'SRC-INV-007',
      );
    });

    it('the site locale check is not registered or emitted', () => {
      expect(CHECK_DEFINITIONS.has('SRC-LOCALE-SITE')).to.equal(false);
      expect(new Set(runCatalogChecks(createDataset()).map((check) => check.validationId))).to.not.include(
        'SRC-LOCALE-SITE',
      );
    });

    it('the custom content check is not registered or emitted', () => {
      expect(CHECK_DEFINITIONS.has('SRC-CONTENT-CUSTOM')).to.equal(false);
      expect(new Set(runCatalogChecks(createDataset()).map((check) => check.validationId))).to.not.include(
        'SRC-CONTENT-CUSTOM',
      );
    });

    it('registered checks have complete definitions', () => {
      const definitions = CHECK_DEFINITIONS;

      expect(definitions.size).to.be.at.least(32);
      for (const [key, definition] of definitions) {
        expect(key).to.equal(definition.validationId);
        expect(definition.title, key).to.not.equal('');
        expect(definition.description, key).to.not.equal('');
        expect(definition.recommendation, key).to.not.equal('');
        expect(definition.steps.length, key).to.be.greaterThan(0);
        expect(definition.errorCode, key).to.not.equal('');
      }
      const groups = new Set(GROUPS.map(([group]) => group));
      for (const [key, definition] of definitions) {
        expect(groups.has(definition.group), key).to.equal(true);
        expect(definition.reviewPolicy.potentialImpact, key).to.not.equal('');
      }
      const expected: CheckDefinition = {
        validationId: 'SRC-CONTENT-REPEATED-NAME',
        group: 'product_information',
        title: 'Description only repeats the product name',
        description: "A product description repeats the product's name in the same locale.",
        recommendation:
          'Review the description field in Business Manager. Update the description to include details about the product.',
        errorCode: 'description_equals_name',
        steps: [
          'Find the product in Business Manager and review the description.',
          'Update the description to include details about the product.',
        ],
        reviewPolicy: {
          importance: 'Low',
          potentialImpact:
            "Agentic commerce search uses description text to improve search results. A product with repeated text doesn't provide additional product detail, which may lower the quality of contextual search results.",
          actionKind: 'review_in_bm',
        },
        blocking: false,
      };
      const actual = definitions.get(expected.validationId)!;
      for (const name of ['validationId', 'group', 'title', 'description', 'recommendation'] as const) {
        expect(actual[name], name).to.equal(expected[name]);
      }
    });

    it('a check delegates static metadata to its definition', () => {
      const definition = definitionFor('SRC-CONTENT-REPEATED-NAME');
      const check = new CheckResult({definition, status: 'review', description: 'Observed description'});

      expect(check.definition).to.equal(definition);
      expect(check.validationId).to.equal(definition.validationId);
      expect(check.title).to.equal(definition.title);
      expect(check.group).to.equal(definition.group);
      const json = check.toJson();
      expect(json).to.not.have.property('definition');
      expect(json).to.not.have.property('required_inputs');
      expect(json.group).to.equal('product_information');
      expect(json.customer_advice).to.not.have.property('group');
    });

    it('a catalog rule uses the registered definition and recommendation', () => {
      const definition = definitionFor('SRC-CONTENT-REPEATED-NAME');
      const product = createProduct({
        productId: 'sku',
        source: 'catalog.xml',
        catalogId: 'store',
        names: new Map([['default', 'Shoe']]),
        longDescriptions: new Map([['default', 'Shoe']]),
      });
      const data = createDataset({
        catalogs: [createCatalog({catalogId: 'store', source: 'catalog.xml', products: [product]})],
      });
      const check = runCatalogChecks(data).find((result) => result.validationId === definition.validationId)!;
      expect(check.definition).to.equal(definition);
      expect(check.status).to.equal('review');
      expect(check.toJson().recommendation).to.equal(definition.recommendation);
    });
  });
});
