'use client';

import Link from "next/link";

import './contactform.css'
import Image from "next/image";
import { useState } from "react";

const ContactForm = () => {

    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');
    const [attachedFile, setAttachedFile] = useState<File | null>(null);

    const [loading, setLoading] = useState(false);
    const [validationError, setValidationError] = useState('');
    const [statusText, setStatusText] = useState('');

    const handleCheckboxChange = (option: string) => {
        setSelectedServices((prev) =>
            prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
        );
        if (validationError) setValidationError('');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setAttachedFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatusText('');
        setValidationError('');

        if (selectedServices.length === 0) {
            setValidationError('Please select at least one interest option above.');
            return;
        }
        if (!name.trim()) {
            setValidationError('Please enter your name.');
            return;
        }
        if (!email.trim()) {
            setValidationError('Please enter your email address.');
            return;
        }
        if (!phone.trim()) {
            setValidationError('Please enter your phone number.');
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('phone', phone);
            formData.append('message', message);

            selectedServices.forEach((service) => formData.append('services', service));

            if (attachedFile) {
                formData.append('file', attachedFile);
            }

            const res = await fetch('api/contact', {
                method: 'POST',
                body: formData,
            });

            if (res.ok) {
                setStatusText('Thank you! Your inquiry has been submitted successfully.');
                setSelectedServices([]);
                setName('');
                setEmail('');
                setPhone('');
                setMessage('');
                setAttachedFile(null);
            } else {
                setStatusText('Something went wrong. Please try again.');
            }
        } catch {
            setStatusText('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="second-section" className="section">
            <div className="container">
                <div className="contact-form-wrapper flex items-start justify-between">
                    <div className="contact-form-left w-[562px]">
                        <h2 className="font-semibold">Every Big Project Starts With A “What If?” </h2>

                        <p className="font-normal text-18 mt-[20px] mb-[24px]">Have a project in mind, a problem to solve, or just an idea that won’t leave your head? Tell us about it. You don’t need a perfect brief or all the answers. Just start the conversation. An expert from the RarePixels team will read your message, understand what you’re looking for, and get back to you with a thoughtful response. No endless forms. No robotic replies. Just a conversation that goes somewhere.</p>

                        <h3 className="h5">Your idea won’t sit in an inbox forever. Response guaranteed in 24 hours.</h3>

                        <div className="contact-cta p-[30px] bg-[#FBF9E9] mt-[54px] rounded-[20px] relative">
                            <div className="contact-cta-left w-[370px] ">
                                <div className="cnct-title-form">
                                    <h4 className="h2 flex items-end gap-[5px]">Got 30 Minutes?</h4>
                                    <div className="skip-the-form w-[100%] h-[100%] mt-[10px]">
                                        <span className="skip-the-form-wrapper">
                                            <Image className="mb-[10px] skip-the-form-image" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/contactpage/contact-form/skip-the-form.svg" alt="" width={163} height={30} draggable={false}></Image>
                                        </span>
                                    </div>
                                </div>
                                <p className="text-18 font-normal mt-[20px] mb-[40px] w-[268px]">No long forms. No guessing games. No waiting around. Book a free 30-minute discovery call and tell us what&apos;s on your mind. We&apos;ll come prepared with questions, ideas, and a clear perspective on where RarePixels can make a difference.</p>
                                <Link href="https://outlook.office.com/book/RarePixelsDesign@rarepixelsdesign.com/" title="Book A Call" target="_blank" className="cnct-cta-for-desktop cyber-cta-btn cyber-white-bg group relative inline-flex h-[40px] items-center text-white transition-colors duration-200" >
                                    <span className="relative z-10 flex items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text white-bg">
                                        Book A Call
                                    </span>

                                    <span className="cyber-pink-pixels" aria-hidden="true">
                                        <span className="cyber-pink-box cyber-pink-lg" />
                                        <span className="cyber-pink-box cyber-pink-sm" />
                                    </span>
                                </Link>
                            </div>

                            <div className="contact-cta-phone w-[208px] h-[219px] absolute bottom-[20px] right-[20px]">
                                <Image className="w-[100%] h-[100%] object-contain" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/contactpage/contact-form/contact-cta-image.svg" alt="contact-call" width={208} height={219} draggable={false}></Image>
                            </div>

                                <Link href="https://outlook.office.com/book/RarePixelsDesign@rarepixelsdesign.com/" title="Book A Call" target="_blank" className="cnct-cta-for-tablet cyber-cta-btn cyber-white-bg group relative inline-flex h-[40px] items-center text-white transition-colors duration-200" >
                                    <span className="relative z-10 flex items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text white-bg">
                                        Book A Call
                                    </span>

                                    <span className="cyber-pink-pixels" aria-hidden="true">
                                        <span className="cyber-pink-box cyber-pink-lg" />
                                        <span className="cyber-pink-box cyber-pink-sm" />
                                    </span>
                                </Link>
                        </div>
                    </div>

                    <div className="contact-form-right w-[872px] flex flex-col">
                        <form onSubmit={handleSubmit} className="hm-inquiry-form-wrapper flex flex-col" noValidate>
                            <h3 className="font-normal" >Hello! I’m interested in (select one or more)</h3>
                            <div className="cnct-form-checkbox" role="group" aria-label="Project type">
                                {['UI/UX Design', 'Web & App Development', 'Brand Identity Design', 'AI Driven Solutions', 'Social Media Management'].map((option) => {
                                    const optionId = `project-${option.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

                                    return (
                                        <span className="cnct-form-checkbox-option inquiry-form-check-option" key={option}>
                                            <input type="checkbox" id={optionId} name="projectType" value={option} checked={selectedServices.includes(option)} onChange={() => handleCheckboxChange(option)} />
                                            <label htmlFor={optionId} className="font-normal text-18">{option}</label>
                                        </span>
                                    );
                                })}
                            </div>

                            <div className="cnct-inquiry-detail mt-[20px] mb-[40px] flex flex-wrap">
                                <h3 className="font-normal"> {' '} My name is {' '}<input className='text-16 border-b border-[#c6c6c6] pl-[10px]' type="text" placeholder='enter name*' name="name" id="name" value={name} onChange={(e) => { setName(e.target.value); if (validationError) setValidationError(''); }} /></h3>
                                <h3 className="font-normal"> {' '} and I want to discuss a potential project. You can email me at {' '} <input className='text-16 border-b border-[#c6c6c6] pl-[10px] ' type="email" name="email" id="email" value={email} placeholder='enter email*' onChange={(e) => { setEmail(e.target.value); if (validationError) setValidationError(''); }} /> {' '} </h3>
                                <h3 className="font-normal"> {' '} or reach me on {' '} <input className='text-16 border-b border-[#c6c6c6] pl-[10px]' type="tel" name="phone" id="phone" value={phone} placeholder='your phone*' onChange={(e) => { setPhone(e.target.value); if (validationError) setValidationError(''); }} />
                                </h3>

                                <div className="hm-inquiry-text-area flex flex-col mt-[10px]">
                                    <h3 className='font-normal'>Here are some details about my project:</h3>
                                    <textarea className='mt-[20px] pl-[10px] w-[720px] h-[90px] border-b border-[#c6c6c6]' name="message" id="message" value={message} placeholder='my project is about......' onChange={(e) => setMessage(e.target.value)}></textarea>
                                </div>
                            </div>

                            <div className="flex items-center gap-[15px] mb-[40px]">
                                <label
                                    htmlFor="file-upload"
                                    role="button"
                                    className="custom-button py-[12px] px-[20px] text-18 font-normal w-[max-content] flex items-center gap-[10px] cnct-upload cursor-pointer"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        const fileInput = document.getElementById('file-upload') as HTMLInputElement | null;
                                        fileInput?.click();
                                    }}
                                >
                                    <span className="truncate max-w-[250px]">
                                        {attachedFile ? attachedFile.name : 'Attach Your Document'}
                                    </span>
                                    <div className="w-[20px] h-[20px] cnct-upload-icon flex-shrink-0">
                                        {/* <Image className="w-[100%] h-[100%]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/contactpage/contact-form/upload-doc.svg" alt="upload" width={32} height={32} draggable={false} /> */}
                                        <svg width="20" height="20" viewBox="0 0 21 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M14 12V5.33333H16.6667V12H14ZM7.33333 21.2C6.55556 20.9778 5.91667 20.5444 5.41667 19.9C4.91667 19.2556 4.66667 18.5111 4.66667 17.6667V5.33333H7.33333V21.2ZM8.33333 26.6667C6.02222 26.6667 4.05556 25.8556 2.43333 24.2333C0.811111 22.6111 0 20.6444 0 18.3333V6C0 4.33333 0.583333 2.91667 1.75 1.75C2.91667 0.583333 4.33333 0 6 0C7.66667 0 9.08333 0.583333 10.25 1.75C11.4167 2.91667 12 4.33333 12 6V16H9.33333V6C9.31111 5.06667 8.98333 4.27778 8.35 3.63333C7.71667 2.98889 6.93333 2.66667 6 2.66667C5.06667 2.66667 4.27778 2.98889 3.63333 3.63333C2.98889 4.27778 2.66667 5.06667 2.66667 6V18.3333C2.64444 19.9111 3.18889 21.25 4.3 22.35C5.41111 23.45 6.75556 24 8.33333 24C8.88889 24 9.41667 23.9278 9.91667 23.7833C10.4167 23.6389 10.8889 23.4222 11.3333 23.1333V26.1C10.8667 26.2778 10.3833 26.4167 9.88333 26.5167C9.38333 26.6167 8.86667 26.6667 8.33333 26.6667ZM14 25.3333V21.3333H10V18.6667H14V14.6667H16.6667V18.6667H20.6667V21.3333H16.6667V25.3333H14Z" fill="black"/>
                                        </svg>
                                    </div>
                                </label>
                            </div>
                            <input type="file" id="file-upload" className="sr-only" onChange={handleFileChange} />

                            {validationError && (<p className="mb-[20px] text-16 font-medium text-red-600"> {validationError} </p>)}

                            <button
                                type="submit"
                                disabled={loading}
                                title="Start Your Project"
                                className="cyber-cta-btn cyber-white-bg w-[max-content] group relative inline-flex h-[40px] items-center text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="relative z-10 flex items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text white-bg">
                                    {loading ? 'Sending...' : 'Start Your Project'}
                                </span>

                                <span className="cyber-pink-pixels" aria-hidden="true">
                                    <span className="cyber-pink-box cyber-pink-lg" />
                                    <span className="cyber-pink-box cyber-pink-sm" />
                                </span>
                            </button>

                            {statusText && (
                                <p className="mt-[20px] font-medium text-16 text-green-600">
                                    {statusText}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactForm