'use client';

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import subscribeEmail from '@/app/api/newsletter';
import styles from './newsletterSubscription.module.css';

export default function NewsletterSubscription() {
    const { executeRecaptcha } = useGoogleReCaptcha();

    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const submitting = useRef(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (success || submitting.current) return;

        // Read the form before starting asynchronous work.
        const formData = new FormData(e.currentTarget);
        const email = String(formData.get('email') ?? '').trim();

        if (!email) {
            setError('Please enter your email address.');
            return;
        }

        if (!executeRecaptcha) {
            setError('Verification is still loading. Please try again shortly.');
            return;
        }

        // Prevent another submission before React updates the button.
        submitting.current = true;
        setLoading(true);
        setError(null);

        try {
            const token = await executeRecaptcha('yourAction');
            const response = await subscribeEmail(email, token);

            if (response === true) {
                setSuccess(true);
            } else {
                setError('We could not complete your signup. Please try again.');
            }
        } catch {
            setError('Something went wrong. Please try again shortly.');
        } finally {
            submitting.current = false;
            setLoading(false);
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.newsletter}>
                <h2>Get Chambana Eats in Your Inbox!</h2>

                <form
                    onSubmit={handleSubmit}
                    className={styles.form}
                    aria-busy={loading}
                >
                    <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        aria-label="Email address"
                        placeholder="Enter Email"
                        required
                        disabled={loading || success}
                        className={styles.input}
                    />

                    <button
                        type="submit"
                        disabled={loading || success}
                        className={styles.button}
                    >
                        {loading
                            ? 'Subscribing…'
                            : success
                              ? 'Success!'
                              : 'Subscribe'}
                    </button>

                    {error && <p role="alert">{error}</p>}

                    {success && (
                        <p role="status">Your signup was successful.</p>
                    )}

                    <p className={styles.google}>
                        This site is protected by reCAPTCHA and the Google&nbsp;
                        <a
                            className={styles.link}
                            href="https://policies.google.com/privacy"
                        >
                            Privacy Policy
                        </a>
                        {' '}and&nbsp;
                        <a
                            className={styles.link}
                            href="https://policies.google.com/terms"
                        >
                            Terms of Service
                        </a>
                        {' '}apply.
                    </p>
                </form>
            </div>
        </div>
    );
}