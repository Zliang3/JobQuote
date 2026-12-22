# API contract

Owner: Zack (Z0). Every handoff between areas is defined here before anyone builds it.

## Accept estimate (Zack)
POST /api/public/estimates/:token/accept

## Create job from estimate (Zack)
POST /api/jobs

## Mark job done (Emran > Zack)
PATCH /api/jobs/:id/status

## Create invoice from job (Arman)
POST /api/invoices

## Mark invoice paid (Arman, Stripe webhook)
POST /api/payments/webhook
