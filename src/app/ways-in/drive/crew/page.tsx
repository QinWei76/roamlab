"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PlannerProgress from "@/components/PlannerProgress";

import {
  getOrCreateCurrentWild,
  updateWildCrew,
} from "@/lib/wildStore";


type VehicleKey =
  | "suv"
  | "truck"
  | "van"
  | "crossover"
  | "city";

type TripKey =
  | "weekend"
  | "road-trip"
  | "basecamp"
  | "remote";

type CrewKey =
  | "solo"
  | "couple"
  | "family"
  | "friends";


const crewLabels: Record<CrewKey, string> = {
  solo: "Solo",
  couple: "Couple",
  family: "Family",
  friends: "Friends",
};


const peopleOptions: Record<CrewKey, number[]> = {
  solo: [1],
  couple: [2],
  family: [3, 4, 5, 6],
  friends: [2, 3, 4, 5, 6],
};


export default function CrewPage() {
  const [vehicle, setVehicle] =
    useState<VehicleKey>("suv");

  const [trip, setTrip] =
    useState<TripKey>("weekend");

  const [selectedCrew, setSelectedCrew] =
    useState<CrewKey | null>(null);

  const [people, setPeople] =
    useState<number | null>(null);

  const [ready, setReady] =
    useState(false);


  /* =======================================================
     READ EXISTING PLANNER CONTEXT FROM URL
     ======================================================= */

  useEffect(() => {
    const params =
      new URLSearchParams(window.location.search);

    const vehicleValue =
      params.get("vehicle");

    const tripValue =
      params.get("trip");

    if (
      vehicleValue === "suv" ||
      vehicleValue === "truck" ||
      vehicleValue === "van" ||
      vehicleValue === "crossover" ||
      vehicleValue === "city"
    ) {
      setVehicle(vehicleValue);
    }

    if (
      tripValue === "weekend" ||
      tripValue === "road-trip" ||
      tripValue === "basecamp" ||
      tripValue === "remote"
    ) {
      setTrip(tripValue);
    }

    setReady(true);
  }, []);


  /* =======================================================
     CHOOSE CREW TYPE

     Solo and Couple have fixed people counts.

     Family and Friends continue to the people picker.
     ======================================================= */

  const chooseCrew = (crew: CrewKey) => {
    setSelectedCrew(crew);

    if (crew === "solo") {
      setPeople(1);
      return;
    }

    if (crew === "couple") {
      setPeople(2);
      return;
    }

    setPeople(null);
  };


  const choosePeople = (count: number) => {
    setPeople(count);
  };


  const closeSelection = () => {
    setSelectedCrew(null);
    setPeople(null);
  };


  /* =======================================================
     CREW → CURRENT WILD

     We save the completed crew selection only when the user
     presses CONTINUE.

     This prevents temporary clicks inside the selection
     panel from changing the persistent Wild before the user
     confirms the choice.
     ======================================================= */

  const continueToDuration = () => {
    if (
      selectedCrew === null ||
      people === null
    ) {
      return;
    }

    getOrCreateCurrentWild("My Wild");

    updateWildCrew({
      type: selectedCrew,
      people,
    });

    window.location.href =
      `/ways-in/drive/duration?vehicle=${vehicle}&trip=${trip}&crew=${selectedCrew}&people=${people}`;
  };


  if (!ready) {
    return (
      <main className="crew-page">
        <div className="crew-loading" />
      </main>
    );
  }


  return (
    <main className="crew-page">
      <section className="crew-stage">

        {/* BACKGROUND */}

        <img
          src="/crew-desk-v2.jpg"
          alt="RoamLab Crew planning desk"
          className="crew-bg"
          draggable={false}
        />


        {/* REAL HTML ROAMLAB LOGO */}

        <Link
          href="/"
          aria-label="RoamLab home"
          style={{
            position: "absolute",
            zIndex: 95000,
            top: "12px",
            left: "20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            textDecoration: "none",
            pointerEvents: "auto",
          }}
        >
          <span
            style={{
              color: "#f3eee2",
              fontSize: "30px",
              lineHeight: "0.95",
              fontWeight: 900,
              letterSpacing: "0.025em",
              textShadow:
                "0 2px 10px rgba(0,0,0,0.85)",
            }}
          >
            ROAMLAB
          </span>

          <span
            style={{
              marginTop: "7px",
              color: "rgba(243,238,226,0.78)",
              fontSize: "8px",
              lineHeight: "1",
              fontWeight: 800,
              letterSpacing: "0.16em",
              textShadow:
                "0 2px 8px rgba(0,0,0,0.85)",
            }}
          >
            PLANS · GEAR · STORIES
          </span>
        </Link>


        {/* GLOBAL NAV */}

        <nav className="crew-nav">
          <div className="crew-nav-links">

            <Link href="/adventure/create">
              EXPLORE
            </Link>

            <Link href="/adventure/create">
              PLAN
            </Link>

            <Link href="/gear-room">
              PREPARE
            </Link>

            <Link href="/field-library">
              SAFETY
            </Link>

            <Link href="/field-library">
              LEARN
            </Link>

            <Link href="/story-studio">
              JOURNAL
            </Link>

            <Link href="/story-studio">
              STORIES
            </Link>

            <Link href="/me/passport">
              BADGES
            </Link>

          </div>

          <Link
            href="/signin"
            className="crew-signin"
          >
            SIGN IN
          </Link>

          <Link
            href="/start-here"
            className="crew-start"
          >
            START YOUR WILD →
          </Link>
        </nav>


        {/* PLANNER PROGRESS */}

        <PlannerProgress
          currentStep={4}
          vehicle={vehicle}
          trip={trip}
        />


        {/* SOLO */}

        <button
          type="button"
          className={`crew-zone crew-solo ${
            selectedCrew === "solo"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseCrew("solo")
          }
          aria-label="Choose Solo"
          aria-pressed={
            selectedCrew === "solo"
          }
        />


        {/* COUPLE */}

        <button
          type="button"
          className={`crew-zone crew-couple ${
            selectedCrew === "couple"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseCrew("couple")
          }
          aria-label="Choose Couple"
          aria-pressed={
            selectedCrew === "couple"
          }
        />


        {/* FAMILY */}

        <button
          type="button"
          className={`crew-zone crew-family ${
            selectedCrew === "family"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseCrew("family")
          }
          aria-label="Choose Family"
          aria-pressed={
            selectedCrew === "family"
          }
        />


        {/* FRIENDS */}

        <button
          type="button"
          className={`crew-zone crew-friends ${
            selectedCrew === "friends"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseCrew("friends")
          }
          aria-label="Choose Friends"
          aria-pressed={
            selectedCrew === "friends"
          }
        />


        {/* BACK TO TRIP STYLE */}

        <Link
          href={`/ways-in/drive/setup?vehicle=${vehicle}`}
          className="crew-back"
        >
          ← TRIP STYLE
        </Link>


        {/* CREW SELECTION PANEL */}

        {selectedCrew && (
          <div className="crew-panel">

            {/* CLOSE */}

            <button
              type="button"
              className="crew-panel-close"
              onClick={closeSelection}
              aria-label="Close crew selection"
            >
              ×
            </button>


            <div className="crew-summary">

              <span>
                YOUR CREW
              </span>

              <strong>
                {crewLabels[selectedCrew]}
              </strong>


              {/* SOLO / COUPLE */}

              {(selectedCrew === "solo" ||
                selectedCrew === "couple") && (
                <div className="crew-people-confirmed">
                  ✓ {people}{" "}
                  {people === 1
                    ? "PERSON"
                    : "PEOPLE"}
                </div>
              )}


              {/* FAMILY / FRIENDS */}

              {(selectedCrew === "family" ||
                selectedCrew === "friends") && (
                <div className="crew-people-picker">

                  <span className="crew-people-question">
                    HOW MANY PEOPLE?
                  </span>

                  <div className="crew-people-options">

                    {peopleOptions[
                      selectedCrew
                    ].map((count) => (
                      <button
                        key={count}
                        type="button"
                        className={`crew-people-button ${
                          people === count
                            ? "is-selected"
                            : ""
                        }`}
                        onClick={() =>
                          choosePeople(count)
                        }
                        aria-pressed={
                          people === count
                        }
                      >
                        {count === 6
                          ? "6+"
                          : count}
                      </button>
                    ))}


                    {people !== null && (
                      <span className="crew-people-selected-text">
                        ✓{" "}
                        {people === 6
                          ? "6+"
                          : people}{" "}
                        PEOPLE
                      </span>
                    )}

                  </div>
                </div>
              )}


              <small>
                STEP 3 OF 5
              </small>

            </div>


            {/* CONTINUE */}

            {people !== null && (
              <button
                type="button"
                className="crew-continue"
                onClick={continueToDuration}
              >
                CONTINUE →
              </button>
            )}

          </div>
        )}

      </section>
    </main>
  );
}
