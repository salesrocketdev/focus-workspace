import { useEffect, useId, useRef } from 'react';
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';

export function Button({ variant = 'secondary', className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'quiet' }) {
  return <button type={type} className={`button button-${variant} ${className}`} {...props} />;
}

export function Card({ title, icon, children, className = '' }: { title: string; icon?: ReactNode; children: ReactNode; className?: string }) {
  const id = useId();
  return <section className={`card ${className}`} aria-labelledby={id}><header className="card-header">{icon}<h2 id={id}>{title}</h2></header><div className="card-content">{children}</div></section>;
}

export function Field({ label, hint, error, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  const id = useId();
  return <label className="field" htmlFor={id}><span>{label}</span><input {...props} id={id} aria-invalid={Boolean(error)} aria-describedby={hint || error ? id + '-hint' : undefined}/>{(error || hint) && <small id={id + '-hint'} className={error ? 'error' : ''}>{error || hint}</small>}</label>;
}

export function SelectField({ label, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: ReactNode }) {
  const id = useId();
  return <label className="field" htmlFor={id}><span>{label}</span><select {...props} id={id}>{children}</select></label>;
}

export function Notice({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <p className={error ? 'notice notice-error' : 'notice'} role={error ? 'alert' : 'status'}>{children}</p>;
}

export function Dialog({ title, closeLabel, children, onClose }: { title: string; closeLabel: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);
  return <dialog ref={ref} className="dialog" aria-labelledby={heading} onCancel={event => { event.preventDefault(); onClose(); }}>
    <header className="dialog-header"><h2 id={heading}>{title}</h2><Button variant="quiet" aria-label={closeLabel} onClick={onClose}>×</Button></header>
    <div className="dialog-content">{children}</div>
  </dialog>;
}
