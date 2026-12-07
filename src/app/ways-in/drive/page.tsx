"use client";

import Link from "next/link";
import { useState } from "react";
import PlannerProgress from "@/components/PlannerProgress";

import {
  getOrCreateCurrentWild,
  updateWildWayIn,
  updateWildActivities,
  updateWildVehicle,
} from "@/lib/wildStore";


type Vehicle =
  | "suv"
  | "truck"
  | "van"
  | "crossover"
  | "city";


export default function DrivePage() {
  const [selected, setSelected] =
    useState<Vehicle | null>(null);


  /* =======================================================
     VEHICLE → CURRENT WILD

     Existing visual interaction stays exactly the same.

     When a vehicle is selected:
     1. Make sure a Current Wild exists
     2. Confirm Ways In = drive
     3. Confirm activity = drive
     4. Save selected vehicle into the same Wild
     5. Continue to the existing Trip Style page
     ======================================================= */

  const chooseVehicle = (vehicle: Vehicle) => {
    setSelected(vehicle);

    getOrCreateCurrentWild("My Wild");

    updateWildWayIn("drive");

    updateWildActivities(["drive"]);

    updateWildVehicle({
      type: vehicle,
    });

    window.setTimeout(() => {
      window.location.href =
        `/ways-in/drive/setup?vehicle=${vehicle}`;
    }, 180);
  };


  return (
    <main className="drv2-page">
      <section className="drv2-stage">

        <img
          src="/drive-desk.jpg"
          alt="RoamLab vehicle selection"
          className="drv2-bg"
          draggable={false}
        />


        {/* GLOBAL NAV */}

        <nav className="drv2-nav">
          <div className="drv2-nav-links">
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
            className="drv2-signin"
          >
            SIGN IN
          </Link>

          <Link
            href="/start-here"
            className="drv2-start"
          >
            START YOUR WILD →
          </Link>
        </nav>


        {/* PLANNER PROGRESS */}

        <PlannerProgress currentStep={2} />


        {/* SUV */}

        <button
          type="button"
          className={`drv2-zone drv2-suv ${
            selected === "suv"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseVehicle("suv")
          }
          aria-label="Choose SUV"
        />


        {/* TRUCK */}

        <button
          type="button"
          className={`drv2-zone drv2-truck ${
            selected === "truck"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseVehicle("truck")
          }
          aria-label="Choose Truck"
        />


        {/* VAN */}

        <button
          type="button"
          className={`drv2-zone drv2-van ${
            selected === "van"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseVehicle("van")
          }
          aria-label="Choose Van"
        />


        {/* CROSSOVER */}

        <button
          type="button"
          className={`drv2-zone drv2-crossover ${
            selected === "crossover"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseVehicle("crossover")
          }
          aria-label="Choose Crossover AWD"
        />


        {/* CITY */}

        <button
          type="button"
          className={`drv2-zone drv2-city ${
            selected === "city"
              ? "selected"
              : ""
          }`}
          onClick={() =>
            chooseVehicle("city")
          }
          aria-label="Choose City Car"
        />


        {/* LOGO */}

        <a
          href="/"
          className="drv2-logo"
          aria-label="RoamLab home"
        />


        {/* BACK */}

        <a
          href="/ways-in"
          className="drv2-back"
        >
          ← WAYS IN
        </a>

      </section>
    </main>
  );
}
