import { useLayoutEffect, useRef } from "react";

// Native dialogs keep focus inside the panel and return it to the opener.
export default function Dialog({ className, titleId, onClose, children, onKeyDown }) {
    const ref = useRef(null);
    useLayoutEffect(() => {
        const dialog = ref.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);
    return (
        <dialog
            ref={ref}
            className={className}
            aria-labelledby={titleId}
            onKeyDown={onKeyDown}
            onCancel={event => {
                // React propagates a nested dialog's Escape event to its parent.
                if (event.target === event.currentTarget) onClose();
            }}
            onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            {children}
        </dialog>
    );
}
