# AI-Powered Package Builder

Status: Verified content draft - media assets still required.

Company: Rentomojo  
Role: Software Developer (Frontend)  
Frontend stack: Vue, Nuxt.js

## Summary

Rentomojo's original furnishing packages were static and offered limited customization. Customers could modify package items, but the experience was not user-friendly, and a package could become unavailable when even one included product variant went out of stock.

The team replaced that constrained experience with an AI-powered package builder. It asks customers about their home, rooms, tenure, and budget, then recommends a personalized package from in-stock catalog variants. Customers can swap individual recommendations before adding the package to their cart.

## The problem

- Static packages gave customers limited choices.
- Existing package customization was possible but difficult to use.
- An out-of-stock variant could make an otherwise useful package unavailable.
- Customers needed personalization without manually assembling every room from the full catalog.
- AI usage had to be protected from token waste, repeated abuse, and bot traffic.
- Adding several recommended products to the cart introduced partial-failure scenarios.

## Manvendra's frontend ownership

- Built the package-builder frontend using Vue and Nuxt.js.
- Implemented the guided questionnaire and recommendation-result experience.
- Implemented individual product swaps using AI-recommended alternatives.
- Implemented resilient batch add-to-cart behaviour.
- Added device-based package-generation limits.
- Added analytics events to measure user interactions and funnel behaviour.

## Customer flow

1. Select a home size: 1, 2, or 3 BHK.
2. Choose which spaces to furnish, such as bedrooms, living space, and kitchen.
3. Choose whether bedrooms should use the same setup or be personalized individually.
4. Select the rental tenure.
5. Set a furnishing budget.
6. Generate a package using in-stock catalog categories, subcategories, and product variants.
7. Review the package and swap individual items with AI-recommended alternatives.
8. Add the accepted package to the cart.

## Recommendation and customization approach

The selected home, room, tenure, and budget preferences are sent into the AI recommendation flow. Recommendations are constrained to in-stock catalog variants so packages are not invalidated by known out-of-stock items.

For every recommended item, the system also provides alternatives through the swap experience. This preserves the convenience of an automatically generated package while keeping customers in control.

## Resilient cart behaviour

A package can contain several products, and each product triggers an independent add-to-cart request.

- If every request succeeds, the customer continues to the cart with the complete package.
- If only some requests succeed, the customer still continues to the cart with the successfully added products.
- If every request fails, the customer remains in the package builder rather than being sent to an empty cart.

This partial-success model prevents one failed item from discarding the customer's entire package.

## Usage protection

Package generation is bounded to reduce repeated token consumption and help protect the AI flow from casual abuse and bot traffic.

## Measurement

Analytics events capture user interactions throughout the package-builder funnel. This tracking showed a 5% increase in completed-order conversion attributed to the package-builder experience.

## Verified outcome

- Completed-order conversion increased by 5%.

## Safe architecture summary

```text
Home + room + tenure + budget choices
                  |
                  v
         AI recommendation flow
                  |
                  v
    In-stock catalog variants only
                  |
                  v
 Primary recommendation + 5 alternatives
                  |
                  v
       Review and swap products
                  |
                  v
 Independent add-to-cart requests per item
          /                     \
 some/all succeed            all fail
        |                        |
        v                        v
 Cart with added items     Stay in builder
```

This diagram intentionally excludes internal service names, prompts, APIs, and confidential catalog implementation details.
