"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Form from "@/components/assistant/Form";
import Message from "@/components/assistant/Message";
import OppCard from "@/components/opportunities/OppCard";

const AssistantPage = () => {
    const [opps, setOpps] = useState([]);
    const [messages, setMessages] = useState([]);

    const [question, setQuestion] = useState("");
    const [title1, setTitle1] = useState("");
    const [title2, setTitle2] = useState("");

    const [loading, setLoading] = useState(false);
    const [oppsLoading, setOppsLoading] = useState(true);

    const [limit, setLimit] = useState(null);
    const [date, setDate] = useState("");

    const [error, setError] = useState("");
    const [oppsError, setOppsError] = useState("");

    // Get investment opportunities
    useEffect(() => {
        const getOpps = async () => {
            try {
                const { data } = await axios.get(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/opps`,
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );
                setOpps(data.opps || []);
            } catch (error) {
                setOppsError(
                    error.response?.data?.message ||
                    "Unable to load investment opportunities."
                );
            } finally {
                setOppsLoading(false);
            }
        };

        getOpps();
    }, []);

    // Send question to AI assistant
    const handleSubmit = async () => {
        if (!question.trim() || loading) {
            return;
        }

        if (limit !== null && limit <= 0) {
            setError("Daily AI limit reached. Try again tomorrow.");
            return;
        }

        const userMessage = {
            role: "user",
            content: question,
            title1: title1,
            title2: title2,
        };

        setMessages((prev) => [...prev, userMessage]);

        setQuestion("");
        setTitle1("");
        setTitle2("");

        setLoading(true);
        setError("");

        try {
            const { data } = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/api/assistant`,
                {
                    question: userMessage.content,
                    title1: userMessage.title1,
                    title2: userMessage.title2,
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: data.response,
                },
            ]);

            setLimit(data.limit);
            setDate(data.date);
        } catch (error) {
            const message =
                error.response?.data?.message ||
                "Something went wrong. Please try again.";

            if (error.response?.status === 429) {
                setLimit(0);
                setDate(error.response?.data?.date || "");
            }

            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />

            <main className="mx-auto w-full max-w-4xl px-4 py-8">

                <section className="mb-8">
                    <h1 className="text-xl text-gray-900">
                        Investment Assistant
                    </h1>

                    <p className="mt-2 text-sm text-gray-600">
                        Ask questions about investment opportunities, understand
                        their risks, or compare different investment options.
                    </p>
                </section>

                <section className="mb-10 border border-gray-200 bg-white p-5">

                    <h2 className="text-xl text-gray-900">
                        Ask SmartInvestor
                    </h2>

                    {limit !== null && (
                        <p className="mt-3 text-sm text-gray-500">
                            AI limit: {limit}
                        </p>
                    )}

                    {date && (
                        <p className="mt-1 text-sm text-gray-500">
                            Date: {date}
                        </p>
                    )}

                    <div className="my-5 bg-gray-50 p-4">

                        {messages.length === 0 ? (
                            <div className="py-10 text-center">
                                <h3 className="text-base text-gray-800">
                                    How can I help you?
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Ask about expected returns, investment risks,
                                    available units, lock-in periods, and exit
                                    conditions.
                                </p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {messages.map((message, index) => (
                                    <Message
                                        key={index}
                                        message={message}
                                    />
                                ))}

                                {loading && (
                                    <p className="text-sm text-gray-500">
                                        SmartInvestor is generating a response...
                                    </p>
                                )}
                            </div>
                        )}
                    </div>

                    {error && (
                        <p className="mb-4 p-3 text-sm text-red-700 bg-red-50">
                            {error}
                        </p>
                    )}

                    <Form
                        question={question}
                        setQuestion={setQuestion}
                        title1={title1}
                        setTitle1={setTitle1}
                        title2={title2}
                        setTitle2={setTitle2}
                        onSubmit={handleSubmit}
                        loading={loading}
                        disabled={limit !== null && limit <= 0}
                    />

                    <p className="mt-4 text-xs text-gray-500">
                        SmartInvestor provides investment information for
                        educational purposes. Expected returns are not guaranteed.
                    </p>
                </section>

                <section>
                    <h2 className="mb-5 text-xl text-gray-900">
                        Available Investment Opportunities
                    </h2>

                    {oppsLoading ? (
                        <p className="py-5 text-sm text-gray-500">
                            Loading...
                        </p>
                    ) : oppsError ? (
                        <p className="bg-red-50 p-3 text-sm text-red-700">
                            {oppsError}
                        </p>
                    ) : opps.length === 0 ? (
                        <p className="py-5 text-sm text-gray-500">
                            No investment opportunities available.
                        </p>
                    ) : (
                        <div className="flex flex-col gap-4">
                            {opps.map((opp) => (
                                <OppCard
                                    key={opp.id}
                                    opp={opp}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default AssistantPage;