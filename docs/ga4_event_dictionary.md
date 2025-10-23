# GA4 Event Dictionary (Stylvio)

All events respect user consent. Do not send when analytics consent is false.

- view_product
  - params: { product_id, brand, price, currency, styleTags[], page_type }
- search_performed
  - params: { query, filters, results_count }
- filter_applied
  - params: { filter_key, filter_value }
- ai_reco_shown
  - params: { count, context }
- ai_reco_clicked
  - params: { product_id, position }
- add_to_board
  - params: { product_id, board_id }
- save_board
  - params: { board_id, items_count }
- click_affiliate_link
  - params: { product_id, merchant_id }
- similar_viewed
  - params: { product_id }
- style_quiz_completed
  - params: { styles[], sizes[], colors[] }
- newsletter_subscribed
  - params: { method }
- account_created
  - params: { method }
- consent_updated
  - params: { analytics, marketing, cdp }
- review_submitted
  - params: { product_id, rating }
