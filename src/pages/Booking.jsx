import { useState } from "react";
import { CalendarCheck, MapPin, Phone, UserRound, Cake } from "lucide-react";
import "./booking.css";

const WHATSAPP_PHONE = "201029972796";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    location: "",
  });

  function updateField(event) {
    const { name, value } = event.currentTarget;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function submitBooking(event) {
    event.preventDefault();

    const message = [
      "السلام عليكم، عايز أحجز موعد في مركز منصور للأسنان.",
      "",
      `الاسم: ${form.name.trim()}`,
      `رقم التليفون: ${form.phone.trim()}`,
      `السن: ${form.age}`,
      `المكان: ${form.location.trim()}`,
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <main className="booking-page">
      <section className="booking-hero">
        <div className="container booking-hero__grid">
          <div className="booking-hero__content">
            <span className="booking-hero__eyebrow">حجز موعد</span>
            <h1>خطوة بسيطة نحو ابتسامة صحية</h1>
            <p>
              املأ البيانات، واتأكد منها، وسيتم إرسال طلب الحجز مباشرة إلى
              واتساب المركز للرد وتأكيد الموعد.
            </p>

            <div className="booking-steps" aria-label="خطوات الحجز">
              <div>
                <span>1</span>
                <p>ادخل بياناتك</p>
              </div>
              <div>
                <span>2</span>
                <p>تأكيد الحجز</p>
              </div>
              <div>
                <span>3</span>
                <p>رد واتساب</p>
              </div>
            </div>
          </div>

          <div className="booking-card">
            <div className="booking-card__header">
              <span className="booking-card__icon" aria-hidden="true">
                <CalendarCheck size={24} />
              </span>
              <div>
                <span>بيانات الحجز</span>
                <h2>احجز موعدك الآن</h2>
              </div>
            </div>

            <form className="booking-form" onSubmit={submitBooking}>
              <label>
                <span>الاسم بالكامل</span>
                <div className="booking-field">
                  <UserRound size={20} aria-hidden="true" />
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={updateField}
                    placeholder="اكتب اسمك"
                    autoComplete="name"
                    minLength={3}
                    required
                  />
                </div>
              </label>

              <label>
                <span>رقم التليفون</span>
                <div className="booking-field">
                  <Phone size={20} aria-hidden="true" />
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={updateField}
                    placeholder="01XXXXXXXXX"
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="(?:\\+?20|0)?1[0125][0-9]{8}"
                    title="ادخل رقم هاتف مصر صحيح"
                    required
                  />
                </div>
              </label>

              <div className="booking-form__row">
                <label>
                  <span>السن</span>
                  <div className="booking-field">
                    <Cake size={20} aria-hidden="true" />
                    <input
                      name="age"
                      type="number"
                      value={form.age}
                      onChange={updateField}
                      placeholder="العمر"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                </label>

                <label>
                  <span>المكان</span>
                  <div className="booking-field">
                    <MapPin size={20} aria-hidden="true" />
                    <input
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={updateField}
                      placeholder="المدينة أو المنطقة"
                      autoComplete="address-level2"
                      minLength={2}
                      required
                    />
                  </div>
                </label>
              </div>

              <button className="booking-form__submit" type="submit">
                تأكيد الحجز عبر واتساب
                <Phone size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
