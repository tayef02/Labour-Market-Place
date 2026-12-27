import { getLang } from "../lib/lang-server";

export async function generateMetadata() {
  const lang = await getLang();

  return {
    title:
      lang === "en"
        ? "About | Labour Market Place"
        : "পরিচিতি | লেবার মার্কেট প্লেস",
  };
}

function Bangla() {
  return (
    <>
      <section className="page-top">
        <h1>এই প্রজেক্ট সম্পর্কে</h1>
        <p>কেন বানানো, কার জন্য, আর কীভাবে বানানো।</p>
      </section>

      <div className="wrap narrow" style={{ maxWidth: "720px" }}>
        <div className="panel">
          <h2>সমস্যাটা</h2>
          <p>
            বাংলাদেশের বেশিরভাগ শহরে একজন দিনমজুর প্রতিদিন সকালে শ্রমিক পয়েন্টে
            দাঁড়িয়ে থাকেন, কেউ এসে কাজে নেবে এই আশায়। সেদিন কোথায় কাজ আছে, চলতি
            মজুরি কত, বা যে নিচ্ছে সে কথামতো টাকা দেবে কিনা — কিছুই তিনি জানেন
            না।
          </p>

          <p>
            যে নিয়োগদাতার হঠাৎ চারজন জোগালি দরকার, তার সমস্যাও একই, শুধু উল্টো
            দিক থেকে। আর দুই পক্ষের মাঝখানে সাধারণত একজন দালাল থাকে, যে এমনিতেই
            কম মজুরি থেকে ভাগ নেয়।
          </p>
        </div>

        <div className="panel">
          <h2>এই সাইট যা করে</h2>
          <p>
            নিয়োগদাতা কাজটা আর দৈনিক মজুরি লিখে পোস্ট করেন। শ্রমিক তার কাজ আর
            জেলার সাথে মেলে এমন পোস্ট দেখেন, পছন্দমতো আবেদন করেন, তারপর দুজনে
            ফোনে কথা বলে নিজেরাই ঠিক করে নেন। সাইট টাকায় হাত দেয় না, মজুরি থেকে
            কিছু নেয় না।
          </p>

          <p>
            কাজ শেষে নিয়োগদাতা শ্রমিককে রেটিং দেন। তাই যে সময়মতো যায় আর পরিষ্কার
            কাজ করে, সে দেখানোর মতো কিছু গড়ে তোলে।
          </p>
        </div>

        <div className="panel">
          <h2>কারা ব্যবহার করেন</h2>
          <ul className="facts">
            <li>
              <span>শ্রমিক</span> কাজ খোঁজেন, আবেদন করেন, রেটিং গড়েন
            </li>
            <li>
              <span>নিয়োগদাতা</span> কাজ পোস্ট করেন, শ্রমিক বাছেন, রেটিং দেন
            </li>
            <li>
              <span>সুপার অ্যাডমিন</span> সব কিছু, নতুন অ্যাডমিন বানানো সহ
            </li>
            <li>
              <span>মডারেটর অ্যাডমিন</span> কাজের পোস্ট অনুমোদন, ব্যবহারকারী ব্লক
            </li>
            <li>
              <span>সাপোর্ট অ্যাডমিন</span> অভিযোগের উত্তর, ব্লক করতে পারেন না
            </li>
          </ul>
        </div>

        <div className="panel">
          <h2>কীভাবে বানানো</h2>
          <ul className="facts">
            <li>
              <span>ফ্রেমওয়ার্ক</span> Next.js (App Router), React
            </li>
            <li>
              <span>ডেটাবেস</span> Supabase (PostgreSQL)
            </li>
            <li>
              <span>লগইন</span> Supabase Auth, পাসওয়ার্ড hash করা
            </li>
            <li>
              <span>নিরাপত্তা</span> Row Level Security, সার্ভারে রোল যাচাই
            </li>
            <li>
              <span>টেবিল</span> profiles, jobs, applications, complaints, ratings
            </li>
            <li>
              <span>সেশন</span> সার্ভারে যাচাই করা cookie
            </li>
          </ul>

          <p className="note">
            সিলেট ইন্টারন্যাশনাল ইউনিভার্সিটির কম্পিউটার সায়েন্স অ্যান্ড
            ইঞ্জিনিয়ারিং কোর্স প্রজেক্টের জন্য লেখা।
          </p>
        </div>

        <div className="panel">
          <h2>প্রথমে যেভাবে বানানো হয়েছিল</h2>
          <p>
            এই সাইটের প্রথম সংস্করণে কোনো ফ্রেমওয়ার্ক ছিল না — শুধু HTML, CSS আর
            সাধারণ JavaScript। কম্পোনেন্ট আর রাউটিং নিজের হাতে ফাংশন লিখে করা
            হয়েছিল। সেই সংস্করণে পাসওয়ার্ড সাদা অক্ষরে রাখা ছিল, RLS খোলা ছিল,
            আর রোল যাচাই হতো শুধু ব্রাউজারে।
          </p>

          <p>
            দ্বিতীয়বার Next.js দিয়ে বানানোর মূল কারণ ছিল ওই তিনটা দুর্বলতা দূর
            করা। পুরনো সংস্করণটা মুছে ফেলা হয়নি, তুলনা করার জন্য রেখে দেওয়া
            হয়েছে।
          </p>
        </div>

        <div className="panel">
          <h2>এখনো যা বাকি</h2>
          <p>
            ফোন নম্বর OTP দিয়ে যাচাই করা হয় না। কাজ অনুমোদন হলে SMS বা হোয়াটসঅ্যাপে
            খবর পাঠানো, কাজ কোথায় তার মানচিত্র, শ্রমিকের প্রোফাইলে ছবি, আর ভয়েস
            দিয়ে ফর্ম পূরণ — এগুলো পরিকল্পনায় আছে।
          </p>
        </div>
      </div>
    </>
  );
}

function English() {
  return (
    <>
      <section className="page-top">
        <h1>About this project</h1>
        <p>Why it was built, who it is for, and how it was built.</p>
      </section>

      <div className="wrap narrow" style={{ maxWidth: "720px" }}>
        <div className="panel">
          <h2>The problem</h2>
          <p>
            In most towns in Bangladesh a day labourer stands at a labour point
            every morning hoping somebody will come and hire him. He has no way
            of knowing where the work is that day, what the going wage is, or
            whether the person hiring will pay what was agreed.
          </p>

          <p>
            An employer who suddenly needs four helpers has the same problem
            from the other side. And between the two there is usually a broker,
            who takes a cut of an already small wage.
          </p>
        </div>

        <div className="panel">
          <h2>What this site does</h2>
          <p>
            An employer posts the job with the daily wage written in. Workers
            see the posts that match their trade and their district, apply to
            the ones they want, and the two settle the rest on the phone. The
            site does not touch the money and takes nothing from the wage.
          </p>

          <p>
            When the job is done the employer rates the worker. So someone who
            turns up on time and works clean builds something he can show.
          </p>
        </div>

        <div className="panel">
          <h2>Who uses it</h2>
          <ul className="facts">
            <li>
              <span>Worker</span> finds work, applies, builds a rating
            </li>
            <li>
              <span>Employer</span> posts work, picks workers, gives ratings
            </li>
            <li>
              <span>Super admin</span> everything, including making new admins
            </li>
            <li>
              <span>Moderator admin</span> approves job posts, blocks users
            </li>
            <li>
              <span>Support admin</span> answers complaints, cannot block anyone
            </li>
          </ul>
        </div>

        <div className="panel">
          <h2>How it was built</h2>
          <ul className="facts">
            <li>
              <span>Framework</span> Next.js (App Router), React
            </li>
            <li>
              <span>Database</span> Supabase (PostgreSQL)
            </li>
            <li>
              <span>Login</span> Supabase Auth, passwords hashed
            </li>
            <li>
              <span>Security</span> Row Level Security, roles checked on the server
            </li>
            <li>
              <span>Tables</span> profiles, jobs, applications, complaints, ratings
            </li>
            <li>
              <span>Session</span> a cookie verified on the server
            </li>
          </ul>

          <p className="note">
            Written for a Computer Science and Engineering course project at
            Sylhet International University.
          </p>
        </div>

        <div className="panel">
          <h2>How it was built the first time</h2>
          <p>
            The first version of this site used no framework at all, only HTML,
            CSS and plain JavaScript. Components and routing were written by
            hand as functions. In that version passwords were stored in plain
            text, RLS was open, and roles were checked only in the browser.
          </p>

          <p>
            Those three weaknesses were the main reason for rebuilding it with
            Next.js. The old version has not been deleted; it was kept for
            comparison.
          </p>
        </div>

        <div className="panel">
          <h2>What is still missing</h2>
          <p>
            Phone numbers are not verified by OTP. An SMS or WhatsApp notice
            when a job is approved, a map of where the work is, photos on worker
            profiles, and filling the form by voice are all still planned.
          </p>
        </div>
      </div>
    </>
  );
}

export default async function About() {
  const lang = await getLang();

  return lang === "en" ? <English /> : <Bangla />;
}
