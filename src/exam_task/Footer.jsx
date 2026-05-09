import React from "react";
import "./Footer.css";

export default function ContactSection() {
  return (
    <div class="container2">

      <section>

        <div class="block">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop"
            alt="Food"
          />
        </div>

        <div class="block">

          <p>MADE TO BROWSE BEAUTIFULLY</p>

          <h1>
            Fresh choices, clear details,
            quick decisions.
          </h1>

          <p>
            We build every plate around sunny produce,
            toasted spices, slow sauces, and the kind
            of comfort food that still feels fresh.
            Come for the warm kitchen energy,
            stay for the next bite.
          </p>

          <div>
            <span>Fresh prep</span>
            <span>Chef picks</span>
            <span>Small batch sauces</span>
            <span>Cafe classics</span>
          </div>

        </div>

      </section>

      <section class="section">

        <div>

          <p>PLAN YOUR NEXT BITE</p>

          <h2>Contact us</h2>

          <p>
            Tell us what you are craving,
            reserve a table, or ask about
            a custom order. We will keep
            something warm ready for you.
          </p>

          <h4>+91 98765 43210</h4>

          <h4>hello@sunbite.example</h4>

          <h4>Open daily, 10:00 AM to 11:00 PM</h4>

        </div>

        <div>

          <form>

            <label>Name</label>
            <input type="text" placeholder="Your name" />

            <label>Email</label>
            <input type="email" placeholder="you@example.com" />

            <label>Message</label>

            <textarea
              rows="5"
              placeholder="Tell us about your order"
            ></textarea>

            <button type="submit">
              Send message
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}