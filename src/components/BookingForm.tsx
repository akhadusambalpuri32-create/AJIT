import React from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { createLead } from '@/src/services/leadService';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number').max(15),
  address: z.string().min(10, 'Please provide a more detailed address'),
  monthlyBill: z.string().min(1, 'Bill amount is required'),
  preferredTime: z.string().min(1, 'Please select a preferred time')
});

type LeadFormData = z.infer<typeof leadSchema>;

export default function BookingForm() {
  const { user, signInWithGoogle } = useAuth();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema)
  });

  const onSubmit = async (data: LeadFormData) => {
    if (!user) {
      signInWithGoogle();
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await createLead({
        ...data,
        userId: user.uid,
        email: user.email || '',
        source: 'Website'
      });
      setIsSuccess(true);
    } catch (err) {
      setError('Failed to book. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-2xl shadow-lg text-center"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
        <p className="text-gray-600 mb-8">
          Thank you for choosing NEXSUN CORE. Our executive will reach out to you within 24 hours.
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-green-600 font-semibold hover:text-green-700 underline underline-offset-4"
        >
          Book another consultation
        </button>
      </motion.div>
    );
  }

  return (
    <div className="glass-card p-8 md:p-12 rounded-[2rem] border border-slate-200/50 shadow-2xl">
      <h3 className="text-2xl font-black text-primary-blue mb-2 uppercase tracking-tight">Reserve Site Survey</h3>
      <p className="text-slate-500 font-medium mb-10 text-sm">Professional technical analysis of your infrastructure.</p>

      {!user && (
        <div className="mb-10 p-5 bg-primary-blue/5 border border-primary-blue/10 rounded-2xl flex items-center gap-4">
          <AlertCircle className="w-5 h-5 text-primary-blue shrink-0" />
          <div className="text-sm">
            <p className="text-primary-blue font-black uppercase tracking-widest text-[10px]">Security Required</p>
            <p className="text-primary-blue/70 font-medium">Please <button onClick={signInWithGoogle} className="underline font-bold">Sign In</button> to secure your reservation.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Applicant Name</label>
            <input
              {...register('name')}
              disabled={!user || isSubmitting}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all disabled:opacity-50 font-medium text-slate-800"
              placeholder="e.g. Rajesh Kumar"
            />
            {errors.name && <p className="mt-1.5 text-[10px] font-bold text-red-500 uppercase tracking-tight">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Contact Number</label>
            <input
              {...register('phone')}
              disabled={!user || isSubmitting}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all disabled:opacity-50 font-medium text-slate-800"
              placeholder="+91 XXXXX XXXXX"
            />
            {errors.phone && <p className="mt-1.5 text-[10px] font-bold text-red-500 uppercase tracking-tight">{errors.phone.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Installation Address</label>
          <textarea
            {...register('address')}
            disabled={!user || isSubmitting}
            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all min-h-[120px] disabled:opacity-50 font-medium text-slate-800"
            placeholder="Complete postal address for site analysis"
          />
          {errors.address && <p className="mt-1.5 text-[10px] font-bold text-red-500 uppercase tracking-tight">{errors.address.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Avg Energy Bill</label>
            <select
              {...register('monthlyBill')}
              disabled={!user || isSubmitting}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all disabled:opacity-50 font-medium text-slate-800 appearance-none"
            >
              <option value="">Select Scale</option>
              <option value="Below 1000">Below ₹1,000</option>
              <option value="1000-2000">₹1,000 - ₹2,000</option>
              <option value="2000-4000">₹2,000 - ₹4,000</option>
              <option value="4000-6000">₹4,000 - ₹6,000</option>
              <option value="Above 6000">Above ₹6,000</option>
            </select>
            {errors.monthlyBill && <p className="mt-1.5 text-[10px] font-bold text-red-500 uppercase tracking-tight">{errors.monthlyBill.message}</p>}
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Consultation Window</label>
            <select
              {...register('preferredTime')}
              disabled={!user || isSubmitting}
              className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary-blue/10 focus:border-primary-blue outline-none transition-all disabled:opacity-50 font-medium text-slate-800 appearance-none"
            >
              <option value="">Select Window</option>
              <option value="9 AM - 12 PM">Morning Slot</option>
              <option value="12 PM - 4 PM">Afternoon Slot</option>
              <option value="4 PM - 8 PM">Evening Slot</option>
            </select>
            {errors.preferredTime && <p className="mt-1.5 text-[10px] font-bold text-red-500 uppercase tracking-tight">{errors.preferredTime.message}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={!user || isSubmitting}
          className="w-full flex items-center justify-center gap-3 py-5 px-8 bg-primary-blue text-white font-black rounded-2xl hover:bg-black focus:ring-4 focus:ring-primary-blue/10 transition-all disabled:opacity-50 uppercase tracking-widest text-xs"
        >
          {isSubmitting ? (
            'Transmitting Data...'
          ) : (
            <>
              Confirm Analysis Order <Send className="w-4 h-4 text-accent-green" />
            </>
          )}
        </button>
        {error && <p className="text-center text-[10px] font-bold text-red-500 uppercase tracking-widest">{error}</p>}
      </form>
    </div>
  );
}
