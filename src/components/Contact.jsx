import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ message: '', isError: false });

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ message: '', isError: false });

    const templateParams = {
      user_first_name: form.current.user_first_name.value,
      user_last_name: form.current.user_last_name.value,
      user_email: form.current.user_email.value,
      message: form.current.message.value
    };

    emailjs.send(
      'service_w7wwo02',
      'template_iwgemj8',
      templateParams,
      'bfIBksUiJrE4_Ax-P'
    )
      .then(() => {
        setSubmitStatus({ message: 'Message sent successfully!', isError: false });
        form.current.reset();
      })
      .catch(() => {
        setSubmitStatus({ message: 'Failed to send message. Please try again.', isError: true });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="min-h-screen bg-black text-white py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-4xl font-bold mb-2 text-center">
          You know the Business and{' '}
          <span className="text-green-500">I know the Chemistry</span>
        </h2>
        <p className="text-center text-gray-300 mb-12">
          Maybe You and I could partner up
        </p>

        {submitStatus.message && (
          <div className={`mb-4 p-3 rounded ${submitStatus.isError ? 'bg-red-500/20 text-red-200' : 'bg-green-500/20 text-green-200'}`}>
            {submitStatus.message}
          </div>
        )}

        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                First name
              </label>
              <input
                type="text"
                name="user_first_name"
                id="firstName"
                className="w-full bg-gray-800 rounded p-3 text-white"
                placeholder="Tyler"
                required
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                Last name
              </label>
              <input
                type="text"
                name="user_last_name"
                id="lastName"
                className="w-full bg-gray-800 rounded p-3 text-white"
                placeholder="Durden"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="user_email"
              id="email"
              className="w-full bg-gray-800 rounded p-3 text-white"
              placeholder="projectmayhem@fc.com"
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              className="w-full bg-gray-800 rounded p-3 text-white"
              placeholder="Let's cook...."
              required
            ></textarea>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Sending...' : 'Submit'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
