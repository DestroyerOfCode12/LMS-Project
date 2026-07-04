import { FormEvent, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) {
      toast.error('Please fill out all fields with a valid email.');
      return;
    }
    setSubmitted(true);
    toast.success("Thanks for reaching out! We'll be in touch soon.");
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="font-display text-4xl font-semibold text-gray-900 mb-3">Get in Touch</h1>
        <p className="text-gray-500">Have a custom order in mind or a question? We'd love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <div className="space-y-6">
          <ContactRow icon={<Phone className="w-5 h-5" />} label="Phone" value="(555) 123-4567" />
          <ContactRow icon={<Mail className="w-5 h-5" />} label="Email" value="hello@malikascakeboutique.com" />
          <ContactRow icon={<MapPin className="w-5 h-5" />} label="Serving Area" value="Greater metro area, pickup & delivery available" />
          <a
            href="https://www.tiktok.com/@malikascakeboutique"
            target="_blank"
            rel="noreferrer"
            className="inline-block text-primary-600 font-medium hover:text-primary-700"
          >
            Follow @malikascakeboutique on TikTok →
          </a>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-primary-50 p-6 space-y-4">
          {submitted && (
            <p className="text-sm text-primary-700 bg-primary-50 rounded-lg px-3 py-2">
              Message sent! We'll respond within 1-2 business days.
            </p>
          )}
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1.5">Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1.5">Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1.5">Message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              className="input resize-none"
              placeholder="Tell us about your event or question..."
            />
          </label>
          <button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-full transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

function ContactRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-100 text-primary-600 shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}
