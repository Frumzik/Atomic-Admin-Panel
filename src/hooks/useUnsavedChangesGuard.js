import { useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

    export function useUnsavedChangesGuard(isDirty, opts = {}) {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const pendingRef = useRef(null);

    const canGoBack = () => {
        try {
        const idx = window.history?.state?.idx ?? 0;
        return idx > 0;
        } catch {
        return true; // на всякий
        }
    };

    const runTarget = useCallback(
        (target) => {
        if (target == null) return;

        if (typeof target === "number") {
            if (target < 0 && !canGoBack()) {
            if (opts.backFallback) {
                navigate(opts.backFallback, { replace: true });
            } else {
                navigate("/", { replace: true });
            }
            } else {
            navigate(target);
            }
            return;
        }

        if (typeof target === "function") {
            target();
            return;
        }
        navigate(target);
        },
        [navigate, opts.backFallback]
    );

    const handleNavigate = useCallback(
        (target) => {
        if (isDirty) {
            pendingRef.current = target;
            setShowModal(true);
        } else {
            runTarget(target);
        }
        },
        [isDirty, runTarget]
    );

    const onConfirm = useCallback(() => {
        const target = pendingRef.current;
        pendingRef.current = null;
        setShowModal(false);
        queueMicrotask(() => runTarget(target));
    }, [runTarget]);

    const onCancel = useCallback(() => {
        pendingRef.current = null;
        setShowModal(false);
    }, []);

    const modal = showModal ? { onConfirm, onCancel } : null;
    return { handleNavigate, modal, showModal };
    }
