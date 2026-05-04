import React from 'react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">About JackiNet</h1>
      <p className="text-gray-500 mb-10 text-lg">
        A community-maintained business directory for Jacksonville, NC and Onslow County.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-navy-500 mb-3">What is JackiNet?</h2>
          <p className="text-gray-600 leading-relaxed">
            JackiNet is a free, open, and locally focused business directory for Jacksonville,
            North Carolina and the surrounding Onslow County area. Our goal is to help residents
            and visitors find local businesses quickly — without ads, tracking, or paywalls.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy-500 mb-3">Where does the data come from?</h2>
          <p className="text-gray-600 leading-relaxed mb-3">
            Business listings are sourced primarily from{' '}
            <a
              href="https://www.openstreetmap.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy-500 underline hover:text-navy-700"
            >
              OpenStreetMap
            </a>
            , a free and collaborative map of the world maintained by volunteers.
            When available, ratings and reviews are supplemented with data from the
            Yelp Fusion API.
          </p>
          <p className="text-gray-600 leading-relaxed">
            All data is cached locally. We do not use Google Maps or any Google services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy-500 mb-3">Community maintained</h2>
          <p className="text-gray-600 leading-relaxed">
            JackiNet is a community project. Business owners and residents can submit
            new listings or corrections directly through the site. All submissions are
            reviewed before being published.
          </p>
          <div className="mt-4">
            <Link to="/submit" className="btn-primary inline-block">
              Add or claim a listing
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-navy-500 mb-3">Privacy</h2>
          <p className="text-gray-600 leading-relaxed">
            JackiNet has no analytics scripts, no tracking pixels, no cookie banners,
            and no third-party advertising. Your browsing stays on your device.
            Business submission emails are used only to follow up on your listing request.
          </p>
        </section>

        <section className="bg-navy-50 border border-navy-100 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-navy-600 mb-2">Want to contribute?</h2>
          <p className="text-gray-600 text-sm mb-3">
            If you know of a business that's missing from the directory, or if you spot
            incorrect information, please submit a correction. You can also improve
            OpenStreetMap coverage for the area directly at{' '}
            <a
              href="https://www.openstreetmap.org/edit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy-500 underline"
            >
              openstreetmap.org/edit
            </a>
            .
          </p>
          <Link to="/submit" className="text-sm text-navy-500 font-medium hover:underline">
            Submit or correct a listing →
          </Link>
        </section>
      </div>
    </div>
  );
}
