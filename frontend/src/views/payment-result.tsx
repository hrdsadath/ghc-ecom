'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Link, useHistory, useLocation } from '../lib/router';
import Header from '../components/Header';
import StoreFooter from '../components/StoreFooter';
import { IconAlert, IconRefresh } from '../components/Icons';
import { FestiveHollyMark } from '../components/FestiveDecor';
import { useCart } from '../contexts/CartContext';
import { api, clearPendingPayment, readPendingPayment } from '../lib/api';
import { Order } from '../types';

type Outcome = 'success' | 'failed' | 'pending';

// Poll quickly while the bank usually answers, then slowly until the order settles:
// the webhook or reconcile job can confirm it minutes later (the payment window is 15 minutes).
const POLL_INTERVAL_MS = 3_000;
const FAST_POLLS = 10;
const SLOW_POLL_INTERVAL_MS = 10_000;
const MAX_POLL_DURATION_MS = 20 * 60 * 1000;

const readOutcome = (value: string | null): Outcome =>
    value === 'success' || value === 'failed' ? value : 'pending';

const isUuid = (value: string | null): value is string =>
    Boolean(value && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value));

const isGatewayOrderId = (value: string | null): value is string => Boolean(value && /^[A-Za-z0-9]{1,20}$/.test(value));

type StatusLookup = { orderId: string } | { hdfcOrderId: string };

/**
 * `?order=<uuid>` from our own links, `?order_id=…` from the SmartGateway return URL,
 * or the order this tab sent to SmartGateway when the return carried no parameters.
 */
const readLookup = (params: URLSearchParams, pendingOrderId: string | null): StatusLookup | null => {
    const orderId = params.get('order');
    if (isUuid(orderId)) return { orderId };
    const hdfcOrderId = params.get('order_id');
    if (isGatewayOrderId(hdfcOrderId)) return { hdfcOrderId };
    if (isUuid(pendingOrderId)) return { orderId: pendingOrderId };
    return null;
};

/**
 * Landing page for the HDFC SmartGateway return URL. SmartGateway sends the customer
 * here with `?order_id=…&status=…`; those parameters are only a hint. The order status
 * from the API (which checks SmartGateway server-to-server) is the source of truth
 * and is polled while the bank confirmation is still pending.
 */
export const PaymentResultPage = () => {
    const history = useHistory();
    const { search } = useLocation();
    const { resetCart } = useCart();
    const params = new URLSearchParams(search);
    // sessionStorage is client-only; read it after hydration so server and client render the same.
    const [pendingOrderId, setPendingOrderId] = useState<string | null>(null);
    const [storageRead, setStorageRead] = useState(false);
    const lookup = readLookup(params, pendingOrderId);
    const lookupKey = lookup ? JSON.stringify(lookup) : null;
    const hint = readOutcome(params.get('outcome'));
    const [status, setStatus] = useState<'checking' | 'pending' | 'failed'>('checking');
    const [error, setError] = useState('');
    const [autoChecking, setAutoChecking] = useState(false);
    const polls = useRef(0);
    const isMounted = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);

    useEffect(() => {
        setPendingOrderId(readPendingPayment());
        setStorageRead(true);
    }, []);

    useEffect(() => {
        if (!storageRead) return;
        if (!lookup) {
            // Without an order to check we cannot say the payment failed; point to order tracking instead.
            setStatus(hint === 'failed' ? 'failed' : 'pending');
            return;
        }
        let timer: ReturnType<typeof setTimeout> | undefined;
        const startedAt = Date.now();
        const scheduleNext = () => {
            polls.current += 1;
            if (polls.current < FAST_POLLS) {
                timer = setTimeout(check, POLL_INTERVAL_MS);
                return;
            }
            setStatus('pending');
            const keepChecking = Date.now() - startedAt < MAX_POLL_DURATION_MS;
            setAutoChecking(keepChecking);
            if (keepChecking) timer = setTimeout(check, SLOW_POLL_INTERVAL_MS);
        };

        const check = async () => {
            try {
                const order: Order = await api.hdfcPaymentStatus(lookup);
                if (!isMounted.current) return;
                setError('');
                if (order.status === 'PAYMENT_PENDING') {
                    scheduleNext();
                    return;
                }
                if (order.status === 'PAYMENT_FAILED' || order.status === 'CANCELLED') {
                    setStatus('failed');
                    return;
                }
                clearPendingPayment();
                resetCart();
                history.replace(`/order-confirmation/${order.id}`);
            } catch (caught) {
                if (!isMounted.current) return;
                setError(caught instanceof Error ? caught.message : 'Payment status could not be checked.');
                // A network blip should not end the automatic checks.
                polls.current = Math.max(polls.current, FAST_POLLS - 1);
                scheduleNext();
            }
        };

        void check();
        return () => {
            if (timer) clearTimeout(timer);
        };
        // resetCart/history are stable; re-running on them would restart polling.
    }, [lookupKey, storageRead]);

    const retry = () => {
        polls.current = 0;
        setError('');
        setStatus('checking');
        api.hdfcPaymentStatus(lookup!)
            .then((order) => {
                if (!isMounted.current) return;
                if (order.status === 'PAYMENT_PENDING') {
                    setStatus('pending');
                } else if (order.status === 'PAYMENT_FAILED' || order.status === 'CANCELLED') {
                    setStatus('failed');
                } else {
                    clearPendingPayment();
                    resetCart();
                    history.replace(`/order-confirmation/${order.id}`);
                }
            })
            .catch((caught) => {
                if (!isMounted.current) return;
                setError(caught instanceof Error ? caught.message : 'Payment status could not be checked.');
                setStatus('pending');
            });
    };

    const failed = status === 'failed';

    return (
        <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian font-body text-cream">
            {/* Ambient Background Glow Orbs */}
            <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-400/10 blur-[130px]" />

            <Header />
            <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-8 lg:py-16">
                <div className="mb-5 text-center">
                    <span className="festive-badge px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]">
                        <FestiveHollyMark size={14} />
                        Christmas &amp; New Year 2027 · Secure Checkout
                    </span>
                </div>
                {status === 'checking' ? (
                    <div className="glass-panel-elevated rounded-3xl p-8 text-center sm:p-12" role="status" aria-live="polite">
                        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-400/10 text-gold-300 shadow-[0_0_20px_rgba(201,163,91,0.15)]">
                            <IconRefresh size={30} className="animate-spin text-gold-400" />
                        </div>
                        <h1 className="mt-6 font-display text-3xl font-semibold text-cream">Confirming your payment</h1>
                        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-cream/60">
                            We are waiting for your bank to confirm the transaction. Please do not close this page or pay again.
                        </p>
                    </div>
                ) : failed ? (
                    <div className="glass-panel-elevated rounded-3xl border-amber-500/30 bg-amber-950/20 p-8 text-center sm:p-12">
                        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/10 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                            <IconAlert size={30} />
                        </div>
                        <h1 className="mt-6 font-display text-3xl font-semibold text-amber-200">Payment not completed</h1>
                        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-cream/65">
                            Your bank did not confirm this payment and nothing has been charged. Your bag has been kept so you can try again.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                            <Link to="/checkout" className="button-primary h-12 px-6">Retry payment</Link>
                            <Link to="/cart" className="button-secondary h-12 px-6">Review bag</Link>
                        </div>
                    </div>
                ) : (
                    <div className="glass-panel-elevated rounded-3xl p-8 text-center sm:p-12">
                        <h1 className="font-display text-3xl font-semibold text-cream">Payment confirmation pending</h1>
                        <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-cream/65">
                            Your bank has not sent the final confirmation yet. If money was debited, the order will be confirmed automatically
                            once the bank responds — you do not need to pay again.
                        </p>
                        {autoChecking && (
                            <p className="glass-pill mt-4 inline-flex items-center gap-2 border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] text-cream/55" role="status" aria-live="polite">
                                <IconRefresh size={12} className="animate-spin text-gold-400" /> Still checking automatically — this page updates on its own.
                            </p>
                        )}
                        {error && <p className="mt-4 rounded-xl border border-red-500/30 bg-red-950/20 p-3 text-xs text-red-300">{error}</p>}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                            {lookup && (
                                <button type="button" onClick={retry} className="button-primary h-12 px-6 gap-2">
                                    <IconRefresh size={16} /> Check again
                                </button>
                            )}
                            <Link to="/order-lookup" className="button-secondary h-12 px-6">Track my order</Link>
                        </div>
                    </div>
                )}
            </main>
            <StoreFooter />
        </div>
    );
};

export default PaymentResultPage;
