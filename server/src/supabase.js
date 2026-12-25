export function createSupabaseApi(config) {
  const customerOrderSelect = 'id,order_group_id,laptop_id,customer_name,customer_phone,rental_start_date,rental_end_date,rental_started_at,rental_ends_at,rental_days,daily_rate,discount_percent,status,total_amount,deposit_amount,delivery_type,locker_address,locker_status,delivery_address,delivery_contact_name,delivery_contact_phone,delivery_preferred_time,delivery_dispatch_mode,delivery_dispatched_at,benefit_requested_type,offer_version,offer_accepted_at,offer_otp_verified_at,residence_address,customer_note,rental_purpose,archa_handoff_sent_at,locker_loading_reference,locker_loaded_at,customer_access_sent_at,replacement_pending_laptop_id,replacement_exchange_method,replacement_exchange_status,replacement_incident_reason,prepayment_replacement_offer_laptop_id,prepayment_replacement_offer_reason,prepayment_replacement_offer_total_amount,prepayment_replacement_offer_created_at,draft_archived_at,reservation_amount,reservation_paid_at,reservation_balance_due_at,return_method,return_locker_address,return_collection_address,return_contact_name,return_contact_phone,return_preferred_time,return_delivery_payer,return_destination_address,return_destination_note,return_access_sent_at,alternative_security_status,alternative_security_requirements,alternative_security_note,alternative_security_expires_at,alternative_security_decided_at,operation_city,representative_name,representative_phone,early_return_settlement_type,early_return_settlement_amount,early_return_settlement_note,early_return_settled_at,created_at,updated_at';
  const normalizeLaptopRate = (laptop) => laptop ? ({
    ...laptop,
    daily_rate: Number(laptop.daily_rate ?? laptop.dailyRate ?? laptop.dailyrate ?? 0)
  }) : null;
  const phoneDigits = (value) => String(value || '').replace(/\D/g, '').replace(/^0+/, '');
  const inList = (values) => [...new Set((values || []).map(value => String(value || '').trim()).filter(Boolean))].map(encodeURIComponent).join(',');
  async function request(path, options = {}) {
    const isLegacyJwtKey = config.supabaseServerKey.startsWith('eyJ');
    let lastError;
    // A cold edge connection to Supabase can occasionally fail on mobile.
    // One very short retry makes account opening resilient without hiding a
    // permanent database/configuration problem.
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch(`${config.supabaseUrl}/rest/v1/${path}`, {
          ...options,
          // Account status must never be served from a stale edge/cache entry:
          // a customer can create an order moments after a previous empty
          // lookup for the same phone number.
          cache: 'no-store',
          headers: {
            apikey: config.supabaseServerKey,
            ...(isLegacyJwtKey ? { Authorization: `Bearer ${config.supabaseServerKey}` } : {}),
            'content-type': 'application/json',
            'cache-control': 'no-cache, no-store, max-age=0',
            pragma: 'no-cache',
            Prefer: 'return=representation',
            ...(options.headers || {})
          }
        });
        const body = await response.json().catch(() => null);
        if (response.ok) return body;
        lastError = new Error(body?.message || body?.hint || `Supabase request failed (${response.status})`);
        if (response.status < 500 && response.status !== 429) throw lastError;
      } catch (error) {
        lastError = error;
      }
      if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 180));
    }
    throw lastError || new Error('Supabase request failed.');
  }

  async function getOne(path) {
    const rows = await request(path);
    return rows?.[0] || null;
  }

  async function listRentableLaptops() {
    // Use the same full records as the catalogue editor. Trying one legacy
    // rate column at a time could select an existing but empty column and turn
    // correctly priced laptops into "0 сом/день" in the replacement menu.
    // The tags are also required to group models by purpose for the manager.
    const rows = await request('laptops?category=eq.rent&select=*&order=sort_order.asc,id.asc&limit=50');
    return (rows || []).map(normalizeLaptopRate);
  }

  async function listCatalogLaptops() {
    return request('laptops?select=*&order=sort_order.asc,id.asc&limit=200').then((rows) =>
      (rows || []).map(normalizeLaptopRate)
    );
  }

  async function storageRequest(path, options = {}) {
    const isLegacyJwtKey = config.supabaseServerKey.startsWith('eyJ');
    const response = await fetch(`${config.supabaseUrl}/storage/v1/${path}`, {
      ...options,
      headers: {
        apikey: config.supabaseServerKey,
        ...(isLegacyJwtKey ? { Authorization: `Bearer ${config.supabaseServerKey}` } : {}),
        'content-type': 'application/json',
        ...(options.headers || {})
      }
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) throw new Error(body?.message || body?.error || `Supabase Storage request failed (${response.status})`);
    return body;
  }

  return {
    getLaptop: (id) => getOne(`laptops?id=eq.${encodeURIComponent(id)}&select=*`).then(normalizeLaptopRate),
    listLaptopsByIds: (ids) => {
      const values = inList(ids);
      return values ? request(`laptops?id=in.(${values})&select=*`).then(rows => (rows || []).map(normalizeLaptopRate)) : Promise.resolve([]);
    },
    listRentableLaptops,
    listCatalogLaptops,
    createLaptop: (laptop) => request('laptops', {
      method:'POST', body:JSON.stringify(laptop)
    }).then((rows) => rows?.[0] || null),
    updateLaptop: (id, patch) => request(`laptops?id=eq.${encodeURIComponent(id)}`, {
      method:'PATCH', body:JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    createOrder: (order) => request('rental_orders', { method: 'POST', body: JSON.stringify(order) }).then((rows) => rows?.[0] || null),
    getOrderByToken: (token) => getOne(`rental_orders?client_token=eq.${encodeURIComponent(token)}&select=*`),
    getOrder: (id) => getOne(`rental_orders?id=eq.${encodeURIComponent(id)}&select=*`),
    createLaptopSale: (sale) => request('laptop_sales', { method:'POST', body:JSON.stringify(sale) }).then((rows) => rows?.[0] || null),
    getLaptopSaleByOrderId: (orderId) => getOne(`laptop_sales?order_id=eq.${encodeURIComponent(orderId)}&select=*`),
    listLaptopSales: (limit = 120) => request(`laptop_sales?select=*&order=sold_at.desc&limit=${Math.min(Math.max(Number(limit) || 120, 1), 500)}`),
    listLaptopSaleEvents: (limit = 500) => request(`rental_order_events?event_type=eq.manager_recorded_laptop_buyout_from_web&select=*&order=created_at.desc&limit=${Math.min(Math.max(Number(limit) || 500, 1), 1000)}`),
    listOrdersByIds: (ids) => {
      const values = inList(ids);
      return values ? request(`rental_orders?id=in.(${values})&select=id,laptop_id,customer_name,customer_phone,rental_start_date,rental_end_date,status,total_amount,deposit_amount,delivery_type,created_at,updated_at&limit=5000`) : Promise.resolve([]);
    },
    listOrdersByStatuses: (statuses) => {
      const values = inList(statuses);
      return values ? request(`rental_orders?status=in.(${values})&select=id,laptop_id,customer_name,customer_phone,rental_start_date,rental_end_date,status,deposit_amount&order=updated_at.desc&limit=5000`) : Promise.resolve([]);
    },
    listOrdersByGroupId: (groupId) => groupId
      ? request(`rental_orders?order_group_id=eq.${encodeURIComponent(groupId)}&select=*&order=created_at.asc&limit=30`)
      : Promise.resolve([]),
    listOrdersByCustomerPhone: async (phone, limit = 30) => {
      const safeLimit = Math.min(Math.max(Number(limit) || 30, 1), 50);
      // `created_at <= now` is always true for existing orders but varies the
      // URL safely, preventing an empty edge-cached lookup from surviving
      // after a customer creates an order for the same phone.
      const readStamp = encodeURIComponent(new Date().toISOString());
      const orderUrl = `rental_orders?customer_phone=eq.${encodeURIComponent(phone)}` +
        `&created_at=lte.${readStamp}&select=${customerOrderSelect}&order=updated_at.desc&limit=${safeLimit}`;
      // The web deployment can arrive a moment before the SQL migration. Keep
      // existing customer cabinets readable in that short window, then use
      // the richer reservation fields as soon as the migration is present.
      const withoutReservationFields = orderUrl.replace(',draft_archived_at,reservation_amount,reservation_paid_at,reservation_balance_due_at', '');
      let exact;
      try { exact = await request(orderUrl); }
      catch (error) { exact = await request(withoutReservationFields); }
      if (exact?.length) return exact;

      // Older orders may have been imported with a different visual phone
      // format (+996 / 996 / 0...). A suffix lookup is a server-side fallback
      // only after authentication; its result is filtered to the full number
      // before anything reaches the browser.
      const digits = phoneDigits(phone);
      const suffix = digits.slice(-6);
      if (!suffix) return [];
      const similarUrl = `rental_orders?customer_phone=ilike.*${encodeURIComponent(suffix)}` +
        `&created_at=lte.${readStamp}&select=${customerOrderSelect}&order=updated_at.desc&limit=${safeLimit}`;
      let similar;
      try { similar = await request(similarUrl); }
      catch (error) { similar = await request(similarUrl.replace(',draft_archived_at,reservation_amount,reservation_paid_at,reservation_balance_due_at', '')); }
      return (similar || []).filter((order) => phoneDigits(order.customer_phone) === digits);
    },
    getOrderPayment: (orderId) => getOne(`rental_order_payments?order_id=eq.${encodeURIComponent(orderId)}&select=*&order=created_at.desc&limit=1`),
    listOrderPayments: (orderId) => request(`rental_order_payments?order_id=eq.${encodeURIComponent(orderId)}&select=*&order=created_at.desc&limit=20`),
    listOrderPaymentsForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(`rental_order_payments?order_id=in.(${values})&select=*&order=created_at.desc&limit=500`) : Promise.resolve([]);
    },
    listPaidPaymentsBetween: (from, until) => request(
      `rental_order_payments?status=eq.paid&paid_at=gte.${encodeURIComponent(from)}&paid_at=lt.${encodeURIComponent(until)}&select=*&order=paid_at.desc&limit=5000`
    ),
    getPaymentByOperationId: (operationId) => getOne(`rental_order_payments?operation_id=eq.${encodeURIComponent(operationId)}&select=*&limit=1`),
    createOrderPayment: (payment) => request('rental_order_payments', {
      method:'POST', body:JSON.stringify(payment)
    }).then((rows) => rows?.[0] || null),
    updateOrderPayment: (id, patch) => request(`rental_order_payments?id=eq.${encodeURIComponent(id)}`, {
      method:'PATCH', body:JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    getCustomerProfile: (phone) => getOne(`customer_profiles?phone=eq.${encodeURIComponent(phone)}&select=phone,full_name,updated_at&limit=1`),
    saveCustomerProfile: (profile) => request('customer_profiles?on_conflict=phone', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(profile)
    }).then((rows) => rows?.[0] || null),
    listCustomerRequests: (orderId) => request(
      `rental_order_customer_requests?order_id=eq.${encodeURIComponent(orderId)}` +
      '&select=id,kind,status,customer_message,requested_days,estimated_amount,proposed_return_date,return_method,return_locker_address,return_collection_address,return_contact_name,return_contact_phone,return_preferred_time,return_delivery_payer,return_destination_address,return_destination_note,replacement_laptop_id,replacement_difference,replacement_note,created_at,updated_at&order=created_at.desc&limit=12'
    ),
    listCustomerRequestsForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(
        `rental_order_customer_requests?order_id=in.(${values})` +
        '&select=id,order_id,kind,status,customer_message,requested_days,estimated_amount,proposed_return_date,return_method,return_locker_address,return_collection_address,return_contact_name,return_contact_phone,return_preferred_time,return_delivery_payer,return_destination_address,return_destination_note,replacement_laptop_id,replacement_difference,replacement_note,created_at,updated_at&order=created_at.desc&limit=500'
      ) : Promise.resolve([]);
    },
    createCustomerRequest: (customerRequest) => request('rental_order_customer_requests', {
      method: 'POST', body: JSON.stringify(customerRequest)
    }).then((rows) => rows?.[0] || null),
    updateCustomerRequest: (id, patch) => request(`rental_order_customer_requests?id=eq.${encodeURIComponent(id)}`, {
      method:'PATCH', body:JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    listBenefitVerifications: (phone) => request(
      `customer_benefit_verifications?phone=eq.${encodeURIComponent(phone)}` +
      '&select=id,benefit_type,status,document_id,reviewer_note,approved_at,expires_at,created_at,updated_at&order=created_at.desc&limit=20'
    ),
    listBenefitVerificationsForPhones: (phones) => {
      const values = inList(phones);
      return values ? request(
        `customer_benefit_verifications?phone=in.(${values})` +
        '&select=id,phone,benefit_type,status,document_id,reviewer_note,approved_at,expires_at,created_at,updated_at&order=created_at.desc&limit=500'
      ) : Promise.resolve([]);
    },
    getBenefitVerificationByDocument: (documentId) => getOne(
      `customer_benefit_verifications?document_id=eq.${encodeURIComponent(documentId)}` +
      '&select=*&limit=1'
    ),
    createBenefitVerification: (verification) => request('customer_benefit_verifications', {
      method:'POST', body:JSON.stringify(verification)
    }).then((rows) => rows?.[0] || null),
    updateBenefitVerification: (id, patch) => request(`customer_benefit_verifications?id=eq.${encodeURIComponent(id)}`, {
      method:'PATCH', body:JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    getOrderFeedback: (orderId) => getOne(`rental_order_feedback?order_id=eq.${encodeURIComponent(orderId)}&select=id,rating,review,suggestion,created_at&limit=1`),
    listOrderFeedbackForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(
        `rental_order_feedback?order_id=in.(${values})` +
        '&select=id,order_id,rating,review,suggestion,created_at&order=created_at.desc&limit=500'
      ) : Promise.resolve([]);
    },
    createOrderFeedback: (feedback) => request('rental_order_feedback', {
      method:'POST', body:JSON.stringify(feedback)
    }).then((rows) => rows?.[0] || null),
    listOrderDocuments: (orderId) => request(
      `rental_order_documents?order_id=eq.${encodeURIComponent(orderId)}` +
      '&select=id,kind,storage_path,file_name,content_type,byte_size,status,uploaded_at,reviewed_at,reviewer_note&order=uploaded_at.desc&limit=20'
    ),
    listOrderDocumentsForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(
        `rental_order_documents?order_id=in.(${values})` +
        '&select=id,order_id,kind,storage_path,file_name,content_type,byte_size,status,uploaded_at,reviewed_at,reviewer_note&order=uploaded_at.desc&limit=500'
      ) : Promise.resolve([]);
    },
    getOrderDocument: (id) => getOne(`rental_order_documents?id=eq.${encodeURIComponent(id)}&select=*&limit=1`),
    reviewOrderDocument: (id, patch) => request(`rental_order_documents?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH', body: JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    registerOrderDocument: (document) => request('rental_order_documents', {
      method: 'POST', body: JSON.stringify(document)
    }).then((rows) => rows?.[0] || null),
    deleteOrderDocument: (id) => request(`rental_order_documents?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }),
    createSignedDocumentUpload: (path) => storageRequest(`object/upload/sign/rental-documents/${path}`, {
      method: 'POST', body: JSON.stringify({})
    }),
    createSignedCatalogImageUpload: (path) => storageRequest(`object/upload/sign/catalog-images/${path}`, {
      method: 'POST', body: JSON.stringify({})
    }),
    createSignedDocumentDownload: (path, expiresIn = 3600) => storageRequest(`object/sign/rental-documents/${path}`, {
      method: 'POST', body: JSON.stringify({ expiresIn })
    }),
    deleteDocumentFile: (path) => storageRequest(`object/rental-documents/${path}`, { method: 'DELETE' }),
    updateOrder: (id, patch) => request(`rental_orders?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH', body: JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    updateOrderIfUnchanged: (id, status, updatedAt, patch) => request(`rental_orders?id=eq.${encodeURIComponent(id)}&status=eq.${encodeURIComponent(status)}&updated_at=eq.${encodeURIComponent(updatedAt)}`, {
      method: 'PATCH', body: JSON.stringify(patch), headers: { Prefer: 'return=representation' }
    }).then(rows => rows?.[0] || null),
    deleteOrder: (id) => request(`rental_orders?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' }),
    getSession: (orderId) => getOne(`rental_order_bot_sessions?order_id=eq.${encodeURIComponent(orderId)}&select=*`),
    getSessionByUser: (userId) => getOne(`rental_order_bot_sessions?telegram_user_id=eq.${encodeURIComponent(userId)}&select=*&order=updated_at.desc`),
    listOrdersByTelegramUser: (userId, limit = 20) => request(
      `rental_orders?telegram_user_id=eq.${encodeURIComponent(userId)}` +
      '&select=id,laptop_id,customer_name,rental_start_date,rental_end_date,rental_days,status,delivery_type,locker_address,created_at,updated_at' +
      `&order=updated_at.desc&limit=${Math.min(Math.max(Number(limit) || 20, 1), 30)}`
    ),
    saveSession: (session) => request('rental_order_bot_sessions?on_conflict=order_id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(session)
    }).then((rows) => rows?.[0] || null),
    setAdminAction: (action) => request('rental_order_admin_actions?on_conflict=order_id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(action)
    }).then((rows) => rows?.[0] || null),
    getAdminAction: (orderId) => getOne(`rental_order_admin_actions?order_id=eq.${encodeURIComponent(orderId)}&select=*`),
    clearAdminAction: (orderId) => request(`rental_order_admin_actions?order_id=eq.${encodeURIComponent(orderId)}`, { method: 'DELETE' }),
    listRecentOrders: async (limit = 12, statuses = []) => {
      const allowedStatuses = Array.isArray(statuses) ? statuses.filter(Boolean) : [];
      const statusFilter = allowedStatuses.length ? `&status=in.(${allowedStatuses.map(encodeURIComponent).join(',')})` : '';
      const readStamp = encodeURIComponent(new Date().toISOString());
      const url = `rental_orders?updated_at=lte.${readStamp}&select=id,laptop_id,customer_name,customer_phone,rental_start_date,rental_end_date,rental_started_at,rental_ends_at,rental_days,daily_rate,discount_percent,status,closing_reason,total_amount,deposit_amount,delivery_type,locker_address,locker_status,delivery_address,delivery_contact_name,delivery_contact_phone,delivery_preferred_time,delivery_dispatch_mode,delivery_dispatched_at,benefit_requested_type,offer_version,offer_accepted_at,offer_otp_verified_at,residence_address,supporting_document_type,identity_document_number,identity_document_issuer,identity_verified_at,identity_verified_by,customer_note,rental_purpose,manager_note,return_condition_note,admin_note,entry_channel,archa_handoff_sent_at,locker_loading_reference,locker_loading_code,locker_loaded_at,customer_access_sent_at,replacement_pending_laptop_id,replacement_exchange_method,replacement_exchange_status,replacement_incident_reason,draft_archived_at,draft_archived_by,reservation_amount,reservation_paid_at,reservation_balance_due_at,return_method,return_locker_address,return_collection_address,return_contact_name,return_contact_phone,return_preferred_time,return_delivery_payer,return_destination_address,return_destination_note,return_access_code,return_access_sent_at,alternative_security_status,alternative_security_requirements,alternative_security_note,alternative_security_expires_at,alternative_security_decided_at,alternative_security_decided_by,emergency_contact_name,emergency_contact_relationship,emergency_contact_phone,emergency_contact_consent_at,operation_city,representative_name,representative_phone,early_return_settlement_type,early_return_settlement_amount,early_return_settlement_note,early_return_settled_at,early_return_settled_by,created_at,updated_at&order=updated_at.desc&limit=${Math.min(Math.max(Number(limit) || 12, 1), 100)}${statusFilter}`;
      const archiveUrl = url.replace('draft_archived_at,draft_archived_by', 'draft_archived_at,draft_archived_by,manager_archived_at,manager_archived_by');
      const legacyArchiveUrl = archiveUrl
        .replace(',closing_reason', '')
        .replace(',entry_channel', '')
        .replace(',draft_archived_at,draft_archived_by,manager_archived_at,manager_archived_by,reservation_amount,reservation_paid_at,reservation_balance_due_at', ',manager_archived_at,manager_archived_by');
      try { return await request(archiveUrl); }
      catch (error) { return request(legacyArchiveUrl); }
    },
    listRentalReminderCandidates: () => request(
      'rental_orders?select=id,customer_name,customer_phone,rental_end_date,rental_ends_at,status' +
      '&status=eq.in_use' +
      '&order=rental_ends_at.asc.nullslast&limit=500'
    ),
    findOverlappingBlockingOrder: async (orderId, laptopId, startDate, endDate) => {
      const excludeOrder = orderId ? `&id=neq.${encodeURIComponent(orderId)}` : '';
      const scope = `rental_orders?select=id,status,rental_start_date,rental_end_date&or=(laptop_id.eq.${encodeURIComponent(laptopId)},replacement_pending_laptop_id.eq.${encodeURIComponent(laptopId)})` +
        `${excludeOrder}&rental_start_date=lt.${encodeURIComponent(endDate)}` +
        `&rental_end_date=gt.${encodeURIComponent(startDate)}`;
      const physicalStatusList = 'issued,in_use,return_requested,awaiting_return_reservation,awaiting_return_dropoff,awaiting_return_collection,returned,incident,replacement_pending';
      const bishkekToday = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Bishkek', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
      const physicalHoldScope = `rental_orders?select=id,status,rental_start_date,rental_end_date&or=(laptop_id.eq.${encodeURIComponent(laptopId)},replacement_pending_laptop_id.eq.${encodeURIComponent(laptopId)})` +
        `${excludeOrder}&rental_end_date=lte.${encodeURIComponent(bishkekToday)}&status=in.(${physicalStatusList})&limit=1`;
      const [active, physicalHold] = await Promise.all([
        request(`${scope}&status=in.(reserved,confirmed,awaiting_archa_reservation,awaiting_locker_loading,awaiting_pickup,issued,in_use,return_requested,awaiting_return_reservation,awaiting_return_dropoff,awaiting_return_collection,returned,incident,replacement_pending)&limit=1`),
        request(physicalHoldScope)
      ]);
      return active?.[0] || physicalHold?.[0] || null;
    },
    claimWebhookUpdate: (updateId) => request('telegram_webhook_updates?on_conflict=update_id', {
      method: 'POST',
      headers: { Prefer: 'resolution=ignore-duplicates,return=representation' },
      body: JSON.stringify({ update_id: updateId })
    }).then((rows) => Boolean(rows?.length)),
    releaseWebhookUpdate: (updateId) => request(`telegram_webhook_updates?update_id=eq.${encodeURIComponent(updateId)}`, { method: 'DELETE' }),
    openSupportCase: (supportCase) => request('rental_order_support_cases?on_conflict=order_id,kind', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(supportCase)
    }).then((rows) => rows?.[0] || null),
    resolveSupportCase: (orderId, kind, resolvedBy) => request(
      `rental_order_support_cases?order_id=eq.${encodeURIComponent(orderId)}&kind=eq.${encodeURIComponent(kind)}`,
      { method: 'PATCH', body: JSON.stringify({ status: 'resolved', resolved_at: new Date().toISOString(), resolved_by: String(resolvedBy) }) }
    ).then((rows) => rows?.[0] || null),
    replyToSupportCase: (orderId, kind, reply, repliedBy) => request(
      `rental_order_support_cases?order_id=eq.${encodeURIComponent(orderId)}&kind=eq.${encodeURIComponent(kind)}`,
      { method: 'PATCH', body: JSON.stringify({ manager_reply:reply, replied_at:new Date().toISOString(), replied_by:String(repliedBy) }) }
    ).then((rows) => rows?.[0] || null),
    listOpenSupportCases: (limit = 12) => request(
      `rental_order_support_cases?select=*&status=eq.open&order=opened_at.desc&limit=${Math.min(Math.max(Number(limit) || 12, 1), 30)}`
    ),
    listOrderSupportCases: (orderId) => request(
      `rental_order_support_cases?order_id=eq.${encodeURIComponent(orderId)}` +
      '&select=id,kind,status,customer_message,opened_at,opened_by,manager_reply,replied_at,replied_by,resolved_at,resolved_by&order=opened_at.desc&limit=30'
    ),
    listOrderSupportCasesForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(
        `rental_order_support_cases?order_id=in.(${values})` +
        '&select=id,order_id,kind,status,customer_message,opened_at,opened_by,manager_reply,replied_at,replied_by,resolved_at,resolved_by&order=opened_at.desc&limit=500'
      ) : Promise.resolve([]);
    },
    createPromo: (promo) => request('rental_promo_codes', {
      method: 'POST', body: JSON.stringify(promo)
    }).then((rows) => rows?.[0] || null),
    getPromoByCode: (code) => getOne(
      `rental_promo_codes?code=eq.${encodeURIComponent(String(code || '').toUpperCase())}` +
      '&select=id,code,discount_percent,status,recipient_phone,expires_at,redeemed_order_id,redeemed_at,created_at&limit=1'
    ),
    redeemPromo: (id, orderId) => request(
      `rental_promo_codes?id=eq.${encodeURIComponent(id)}&status=eq.issued&redeemed_order_id=is.null`, {
        method:'PATCH',
        body:JSON.stringify({ status:'redeemed', redeemed_order_id:orderId, redeemed_at:new Date().toISOString() })
      }
    ).then((rows) => rows?.[0] || null),
    revokePromo: (id) => request(
      `rental_promo_codes?id=eq.${encodeURIComponent(id)}&status=eq.issued`, {
        method:'PATCH', body:JSON.stringify({ status:'revoked' })
      }
    ).then((rows) => rows?.[0] || null),
    listRecentPromos: (limit = 100) => request(
      'rental_promo_codes?select=id,code,discount_percent,status,recipient_phone,issued_from_order_id,expires_at,redeemed_order_id,redeemed_at,created_at' +
      `&order=created_at.desc&limit=${Math.min(Math.max(Number(limit) || 100, 1), 200)}`
    ),
    createB2BLead: (lead) => request('b2b_leads', {
      method:'POST', body:JSON.stringify(lead)
    }).then((rows) => rows?.[0] || null),
    listB2BLeads: (limit = 100) => request(
      'b2b_leads?select=id,company_name,contact_name,phone,email,quantity,term_months,device_profile,delivery_preference,comment,status,manager_note,created_at,updated_at' +
      `&order=created_at.desc&limit=${Math.min(Math.max(Number(limit) || 100, 1), 200)}`
    ),
    updateB2BLead: (id, patch) => request(`b2b_leads?id=eq.${encodeURIComponent(id)}`, {
      method:'PATCH', body:JSON.stringify(patch)
    }).then((rows) => rows?.[0] || null),
    listPromosByPhone: (phone) => request(
      `rental_promo_codes?recipient_phone=eq.${encodeURIComponent(phone)}` +
      '&select=id,code,discount_percent,status,expires_at,redeemed_order_id,redeemed_at,created_at&order=created_at.desc&limit=50'
    ),
    getAdminActionByUser: (userId) => getOne(`rental_order_admin_actions?admin_user_id=eq.${encodeURIComponent(userId)}&select=*&order=created_at.desc`),
    createEvent: (event) => request('rental_order_events', {
      method: 'POST', body: JSON.stringify(event)
    }).then((rows) => rows?.[0] || null),
    listOrderEvents: (orderId) => request(
      `rental_order_events?order_id=eq.${encodeURIComponent(orderId)}&select=id,event_type,actor_type,actor_telegram_id,metadata,created_at&order=created_at.asc&limit=500`
    ),
    listOrderEventsForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(
        `rental_order_events?order_id=in.(${values})&select=order_id,event_type,metadata,created_at&order=created_at.desc&limit=2000`
      ) : Promise.resolve([]);
    },
    listInvoiceEventsForOrders: (orderIds) => {
      const values = inList(orderIds);
      return values ? request(
        `rental_order_events?order_id=in.(${values})&event_type=eq.bakai_qr_created_from_web` +
        '&select=order_id,event_type,metadata,created_at&order=created_at.desc&limit=500'
      ) : Promise.resolve([]);
    },
    hasOrderEvent: (orderId, eventType) => getOne(
      `rental_order_events?order_id=eq.${encodeURIComponent(orderId)}&event_type=eq.${encodeURIComponent(eventType)}&select=id&limit=1`
    ),
    listOrdersWithEvent: (orderIds, eventType) => {
      const values = inList(orderIds);
      return values ? request(`rental_order_events?order_id=in.(${values})&event_type=eq.${encodeURIComponent(eventType)}&select=order_id&limit=500`) : Promise.resolve([]);
    },
    getRecentCabinetChallenge: (phone) => getOne(
      `customer_auth_challenges?phone=eq.${encodeURIComponent(phone)}&consumed_at=is.null&select=*&order=created_at.desc&limit=1`
    ),
    createCabinetChallenge: (challenge) => request('customer_auth_challenges', {
      method: 'POST', body: JSON.stringify(challenge)
    }).then((rows) => rows?.[0] || null),
    incrementCabinetChallenge: (id, attempts) => request(`customer_auth_challenges?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH', body: JSON.stringify({ attempts }), headers: { Prefer: 'return=representation' }
    }).then((rows) => rows?.[0] || null),
    consumeCabinetChallenge: (id) => request(`customer_auth_challenges?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH', body: JSON.stringify({ consumed_at: new Date().toISOString() })
    }).then((rows) => rows?.[0] || null),
    getCabinetSession: (tokenHash) => getOne(
      `customer_cabinet_sessions?token_hash=eq.${encodeURIComponent(tokenHash)}&select=*&limit=1`
    ),
    createCabinetSession: (session) => request('customer_cabinet_sessions', {
      method: 'POST', body: JSON.stringify(session)
    }).then((rows) => rows?.[0] || null),
    touchCabinetSession: (id) => request(`customer_cabinet_sessions?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH', body: JSON.stringify({ last_seen_at: new Date().toISOString() })
    }).then((rows) => rows?.[0] || null),
    revokeCabinetSession: (tokenHash) => request(`customer_cabinet_sessions?token_hash=eq.${encodeURIComponent(tokenHash)}`, {
      method: 'PATCH', body: JSON.stringify({ revoked_at: new Date().toISOString() })
    }).then((rows) => rows?.[0] || null)
  };
}
