"use client";

import { useEffect, useState } from "react";
import { divisionList, upazilaList, allDivisions } from "../lib/locations";
import { fetchDivisions, fetchDistricts } from "../lib/bdapis";
import { useT } from "./LangProvider";
import Speak from "./Speak";

export default function LocationPicker({ form, setForm }) {
  const t = useT();
  const [divisions, setDivisions] = useState(allDivisions);
  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);
  const [source, setSource] = useState("local");

  useEffect(() => {
    let alive = true;

    fetchDivisions()
      .then((names) => {
        if (alive) {
          setDivisions(names);
          setSource("api");
        }
      })
      .catch(() => {
        if (alive) {
          setDivisions(allDivisions);
          setSource("local");
        }
      });

    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    let alive = true;

    if (!form.division) {
      setDistricts([]);
      setUpazilas([]);
      return;
    }

    function useLocal() {
      if (!alive) return;
      setDistricts(divisionList[form.division] || []);
      setSource("local");
    }

    fetchDistricts(form.division)
      .then((out) => {
        if (!alive) return;
        setDistricts(out.names);
        setUpazilas(out.upazilas[form.district] || []);
        setSource("api");
      })
      .catch(useLocal);

    return () => {
      alive = false;
    };
  }, [form.division]);

  useEffect(() => {
    let alive = true;

    if (!form.district) {
      setUpazilas([]);
      return;
    }

    if (source === "local") {
      setUpazilas(upazilaList[form.district] || []);
      return;
    }

    fetchDistricts(form.division)
      .then((out) => {
        if (!alive) return;
        const list = out.upazilas[form.district] || [];
        setUpazilas(list.length ? list : upazilaList[form.district] || []);
      })
      .catch(() => {
        if (alive) {
          setUpazilas(upazilaList[form.district] || []);
        }
      });

    return () => {
      alive = false;
    };
  }, [form.district]);

  function pickDivision(event) {
    setForm({
      ...form,
      division: event.target.value,
      district: "",
      upazila: "",
    });
  }

  function pickDistrict(event) {
    setForm({ ...form, district: event.target.value, upazila: "" });
  }

  function pickUpazila(event) {
    setForm({ ...form, upazila: event.target.value });
  }

  return (
    <>
      <div className="field">
        <label htmlFor="division">
          {t("বিভাগ")} <Speak say={t("বিভাগ")} />
        </label>
        <select
          id="division"
          value={form.division}
          onChange={pickDivision}
          required
        >
          <option value="">{t("বিভাগ বেছে নিন")}</option>
          {divisions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="two">
        <div className="field">
          <label htmlFor="district">
          {t("জেলা")} <Speak say={t("জেলা")} />
        </label>
          <select
            id="district"
            value={form.district}
            onChange={pickDistrict}
            required
          >
            <option value="">
              {form.division ? t("জেলা বেছে নিন") : t("আগে বিভাগ বাছুন")}
            </option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="upazila">
          {t("উপজেলা")} <Speak say={t("উপজেলা")} />
        </label>
          <select
            id="upazila"
            value={form.upazila}
            onChange={pickUpazila}
            required
          >
            <option value="">
              {form.district ? t("উপজেলা বেছে নিন") : t("আগে জেলা বাছুন")}
            </option>
            {upazilas.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="note" style={{ marginTop: "-6px" }}>
        {source === "api"
          ? t("ঠিকানা bdapis থেকে আনা হচ্ছে।")
          : "bdapis " + t("এ পৌঁছানো যায়নি, সাইটের নিজের তালিকা ব্যবহার হচ্ছে।")}
      </p>
    </>
  );
}
