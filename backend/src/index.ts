export interface Env {
  RAZORPAY_KEY_ID: string;
  RAZORPAY_KEY_SECRET: string;
  RAZORPAY_WEBHOOK_SECRET?: string;
  SANITY_PROJECT_ID: string;
  SANITY_DATASET: string;
  CORS_ORIGIN?: string;
  CONTACT_RECEIVER_EMAIL?: string;
  DB: D1Database;
}

interface CouponDefinition {
  code: string;
  discountPercent: number;
  active: boolean;
  description: string;
}

const COUPONS: CouponDefinition[] = [
  { code: 'MENTORIA10', discountPercent: 10, active: true, description: '10% discount on mentoring programs' },
  { code: 'SHIRVAIKER10', discountPercent: 10, active: true, description: '10% special discount' },
  { code: 'CAREER20', discountPercent: 20, active: true, description: '20% off career mentoring' },
  { code: 'CONSULT500', discountPercent: 15, active: true, description: 'Special consultation offer' },
];

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  });
}

function parseAmountToPaise(rawPrice: any): number {
  if (typeof rawPrice === 'number') {
    // All frontend plan prices are passed in INR rupees (up to ~50,000); convert to paise unless already >= 100,000
    return rawPrice < 100000 ? rawPrice * 100 : rawPrice;
  }
  if (typeof rawPrice === 'string') {
    const cleaned = rawPrice.replace(/[^0-9]/g, '');
    const num = parseInt(cleaned, 10);
    if (isNaN(num)) return 0;
    return num * 100;
  }
  return 0;
}

async function verifyHmacSha256(secret: string, message: string, signature: string): Promise<boolean> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  const hex = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return hex.toLowerCase() === signature.toLowerCase();
}

async function sendEmailNotification(toEmail: string, subject: string, textContent: string, htmlContent: string) {
  try {
    await fetch('https://api.mailchannels.net/tx/v1/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: toEmail, name: 'Prof. Sunil S. Shirvaiker' }],
          },
        ],
        from: {
          email: 'contact@shirvaikerconsulting.com',
          name: 'Shirvaiker Consulting Portal',
        },
        subject: subject,
        content: [
          { type: 'text/plain', value: textContent },
          { type: 'text/html', value: htmlContent },
        ],
      }),
    });
  } catch (err) {
    console.error('Email send failed:', err);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // Health check
    if (url.pathname === '/health' || url.pathname === '/api/health') {
      return jsonResponse({ ok: true, service: 'shirvaiker-backend' });
    }

    // Public config endpoint
    if (url.pathname === '/api/config') {
      return jsonResponse({
        keyId: env.RAZORPAY_KEY_ID,
        sanityProjectId: env.SANITY_PROJECT_ID,
        sanityDataset: env.SANITY_DATASET,
      });
    }

    // Validate coupon code
    if (url.pathname === '/api/validate-coupon' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const code = (body.coupon || '').trim().toUpperCase();
        const found = COUPONS.find((c) => c.active && c.code === code);
        if (!found) {
          return jsonResponse({ valid: false, message: 'Invalid or expired coupon code' }, 400);
        }

        const rawAmount = body.amount;
        const amountPaise = parseAmountToPaise(rawAmount);
        const discountPaise = Math.round((amountPaise * found.discountPercent) / 100);
        const finalAmountPaise = Math.max(0, amountPaise - discountPaise);

        return jsonResponse({
          valid: true,
          code: found.code,
          discountPercent: found.discountPercent,
          description: found.description,
          originalAmountPaise: amountPaise,
          discountPaise,
          finalAmountPaise,
        });
      } catch (err: any) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    // Create Razorpay Order
    if (url.pathname === '/api/create-order' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const rawAmount = body.amount;
        let amountPaise = parseAmountToPaise(rawAmount);

        let appliedCoupon: CouponDefinition | null = null;
        if (body.coupon) {
          const code = body.coupon.trim().toUpperCase();
          const match = COUPONS.find((c) => c.active && c.code === code);
          if (match) {
            appliedCoupon = match;
            const discountPaise = Math.round((amountPaise * match.discountPercent) / 100);
            amountPaise = Math.max(0, amountPaise - discountPaise);
          }
        }

        const planTitle = body.planTitle || body.title || 'Career Mentoring Plan';
        const receipt = 'rcpt_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 6);

        const rzpResponse = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`),
          },
          body: JSON.stringify({
            amount: amountPaise,
            currency: 'INR',
            receipt: receipt,
            payment_capture: 1,
            notes: {
              planTitle: planTitle,
              customerName: body.name || '',
              customerEmail: body.email || '',
              customerPhone: body.phone || '',
              coupon: appliedCoupon ? appliedCoupon.code : 'NONE',
            },
          }),
        });

        if (!rzpResponse.ok) {
          const errText = await rzpResponse.text();
          return jsonResponse({ error: 'Razorpay order creation failed', details: errText }, 500);
        }

        const orderData: any = await rzpResponse.json();

        // Save order lead in D1 database
        if (env.DB) {
          try {
            await env.DB.prepare(
              `INSERT INTO payment_leads (
                plan_id, plan_title, customer_name, customer_email, customer_phone,
                coupon_code, base_amount_paise, final_amount_paise, order_id, status, created_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
            )
              .bind(
                body.planId || planTitle,
                planTitle,
                body.name || '',
                body.email || '',
                body.phone || '',
                appliedCoupon ? appliedCoupon.code : '',
                parseAmountToPaise(rawAmount),
                amountPaise,
                orderData.id,
                'created'
              )
              .run();
          } catch (dbErr) {
            console.error('D1 payment_leads insert error:', dbErr);
          }
        }

        return jsonResponse({
          ...orderData,
          keyId: env.RAZORPAY_KEY_ID,
          appliedCoupon: appliedCoupon ? appliedCoupon.code : null,
          discountPercent: appliedCoupon ? appliedCoupon.discountPercent : 0,
        });
      } catch (err: any) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    // Verify Payment Signature
    if (url.pathname === '/api/verify-payment' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
          return jsonResponse({ error: 'Missing required payment verification details' }, 400);
        }

        const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
        const isValid = await verifyHmacSha256(env.RAZORPAY_KEY_SECRET, payload, razorpay_signature);

        if (!isValid) {
          return jsonResponse({ success: false, error: 'Invalid payment signature' }, 400);
        }

        // Ensure payment is captured in Razorpay so it does not auto-refund
        const authHeader = 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
        const paymentRes = await fetch(`https://api.razorpay.com/v1/payments/${razorpay_payment_id}`, {
          method: 'GET',
          headers: { Authorization: authHeader },
        });

        if (!paymentRes.ok) {
          const errText = await paymentRes.text();
          return jsonResponse({ success: false, error: 'Failed to fetch payment status from Razorpay', details: errText }, 502);
        }

        let paymentData: any = await paymentRes.json();

        if (paymentData.status === 'authorized') {
          const captureRes = await fetch(`https://api.razorpay.com/v1/payments/${razorpay_payment_id}/capture`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: authHeader,
            },
            body: JSON.stringify({
              amount: paymentData.amount,
              currency: paymentData.currency || 'INR',
            }),
          });

          if (!captureRes.ok) {
            const captureErr = await captureRes.text();
            return jsonResponse({ success: false, error: 'Payment authorized but capture failed', details: captureErr }, 502);
          }

          paymentData = await captureRes.json();
        }

        if (paymentData.status !== 'captured') {
          return jsonResponse(
            { success: false, error: `Payment is in "${paymentData.status}" state and not captured` },
            400
          );
        }

        // Update lead status in D1
        if (env.DB) {
          try {
            await env.DB.prepare(
              `UPDATE payment_leads 
               SET payment_id = ?, status = 'paid' 
               WHERE order_id = ?`
            )
              .bind(razorpay_payment_id, razorpay_order_id)
              .run();
          } catch (dbErr) {
            console.error('D1 update payment status error:', dbErr);
          }
        }

        // Send confirmation email to founder
        const adminEmail = env.CONTACT_RECEIVER_EMAIL || 'sunil@shirvaikerconsulting.com';
        const subject = `[Payment Received] ${body.planTitle || 'Mentoring Program'} - Rs. ${(body.amount ? body.amount / 100 : 0)}`;
        const text = `New payment confirmed:\n\nPlan: ${body.planTitle}\nCustomer: ${body.name}\nEmail: ${body.email}\nPhone: ${body.phone}\nPayment ID: ${razorpay_payment_id}\nOrder ID: ${razorpay_order_id}`;
        const html = `
          <h2>Payment Received Successfully</h2>
          <p><strong>Plan:</strong> ${body.planTitle || 'N/A'}</p>
          <p><strong>Customer Name:</strong> ${body.name || 'N/A'}</p>
          <p><strong>Email:</strong> ${body.email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${body.phone || 'N/A'}</p>
          <p><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
          <p><strong>Order ID:</strong> ${razorpay_order_id}</p>
        `;
        await sendEmailNotification(adminEmail, subject, text, html);

        return jsonResponse({ success: true, message: 'Payment verified successfully' });
      } catch (err: any) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    // Razorpay Webhook (auto-capture authorized payments & sync D1 status)
    if (url.pathname === '/api/webhook/razorpay' && request.method === 'POST') {
      try {
        if (!env.RAZORPAY_WEBHOOK_SECRET) {
          return jsonResponse({ error: 'RAZORPAY_WEBHOOK_SECRET is not configured' }, 500);
        }

        const rawBody = await request.text();
        const signature = request.headers.get('x-razorpay-signature') || '';
        const isValid = await verifyHmacSha256(env.RAZORPAY_WEBHOOK_SECRET, rawBody, signature);

        if (!isValid) {
          return jsonResponse({ error: 'Invalid webhook signature' }, 400);
        }

        const eventData: any = JSON.parse(rawBody);
        const event = eventData.event;
        const payment = eventData.payload?.payment?.entity;

        if (event === 'payment.authorized' && payment?.id) {
          if (payment.status === 'authorized') {
            const authHeader = 'Basic ' + btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
            const captureRes = await fetch(`https://api.razorpay.com/v1/payments/${payment.id}/capture`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: authHeader,
              },
              body: JSON.stringify({
                amount: payment.amount,
                currency: payment.currency || 'INR',
              }),
            });

            if (!captureRes.ok) {
              const captureErr = await captureRes.text();
              console.error('Webhook capture failed:', captureErr);
              return jsonResponse({ error: 'Webhook capture failed', details: captureErr }, 502);
            }
          }

          if (env.DB && payment.order_id) {
            try {
              await env.DB.prepare(
                `UPDATE payment_leads
                 SET payment_id = ?, status = 'paid'
                 WHERE order_id = ?`
              )
                .bind(payment.id, payment.order_id)
                .run();
            } catch (dbErr) {
              console.error('D1 webhook update error:', dbErr);
            }
          }
        } else if ((event === 'payment.captured' || event === 'order.paid') && payment?.order_id) {
          if (env.DB) {
            try {
              await env.DB.prepare(
                `UPDATE payment_leads
                 SET payment_id = ?, status = 'paid'
                 WHERE order_id = ?`
              )
                .bind(payment.id || '', payment.order_id)
                .run();
            } catch (dbErr) {
              console.error('D1 webhook update error:', dbErr);
            }
          }
        } else if (event === 'payment.failed' && payment?.order_id) {
          if (env.DB) {
            try {
              await env.DB.prepare(
                `UPDATE payment_leads
                 SET payment_id = ?, status = 'failed'
                 WHERE order_id = ? AND status != 'paid'`
              )
                .bind(payment.id || '', payment.order_id)
                .run();
            } catch (dbErr) {
              console.error('D1 webhook failed-status update error:', dbErr);
            }
          }
        }

        return jsonResponse({ received: true, event });
      } catch (err: any) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    // Contact Us Form Submission
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const body: any = await request.json();
        const { name, email, phone, service, message } = body;

        if (!name || !email || !message) {
          return jsonResponse({ error: 'Name, email, and message are required.' }, 400);
        }

        // 1. Store in D1 Database
        if (env.DB) {
          try {
            await env.DB.prepare(
              `INSERT INTO contact_leads (name, email, phone, service, message, created_at)
               VALUES (?, ?, ?, ?, ?, datetime('now'))`
            )
              .bind(name, email, phone || '', service || 'General Inquiry', message)
              .run();
          } catch (dbErr) {
            console.error('D1 contact_leads insert error:', dbErr);
          }
        }

        // 2. Send email to sunil@shirvaikerconsulting.com
        const recipient = env.CONTACT_RECEIVER_EMAIL || 'sunil@shirvaikerconsulting.com';
        const subject = `[Website Contact Inquiry] ${service || 'New Requirement'} from ${name}`;
        const textContent = `You have received a new consultation inquiry from your website.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nService / Area: ${service || 'General'}\n\nRequirement / Message:\n${message}\n\nSubmitted on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;
        
        const htmlContent = `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h2 style="color: #1a525f; margin-top: 0;">New Website Requirement Submitted</h2>
            <p>A visitor has submitted a new inquiry via the contact form on <strong>Shirvaiker Consulting & Services</strong>:</p>
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
              <tr>
                <td style="padding: 8px 12px; background: #f8fafc; font-weight: bold; width: 35%;">Full Name:</td>
                <td style="padding: 8px 12px; border-bottom: 1px solid #f1f5f9;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 12px; background: #f8fafc; font-weight: bold;">Email Address:</td>
                <td style="padding: 8px 12px; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${email}">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 12px; background: #f8fafc; font-weight: bold;">Phone Number:</td>
                <td style="padding: 8px 12px; border-bottom: 1px solid #f1f5f9;">${phone ? `<a href="tel:${phone}">${phone}</a>` : 'Not provided'}</td>
              </tr>
              <tr>
                <td style="padding: 8px 12px; background: #f8fafc; font-weight: bold;">Area of Interest:</td>
                <td style="padding: 8px 12px; border-bottom: 1px solid #f1f5f9;">${service || 'General Inquiry'}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 15px; background: #f0f9ff; border-left: 4px solid #1a525f; border-radius: 4px;">
              <h4 style="margin: 0 0 8px 0; color: #1a525f;">Requirement / Message:</h4>
              <p style="margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="margin-top: 20px; font-size: 12px; color: #94a3b8;">This email was automatically dispatched from your website backend via Cloudflare Workers.</p>
          </div>
        `;

        await sendEmailNotification(recipient, subject, textContent, htmlContent);

        return jsonResponse({
          success: true,
          message: 'Thank you for reaching out. We will get back to you shortly.',
        });
      } catch (err: any) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    return jsonResponse({ error: 'Endpoint not found' }, 404);
  },
};
