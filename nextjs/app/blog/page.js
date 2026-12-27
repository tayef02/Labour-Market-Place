import { getLang } from "../lib/lang-server";

export async function generateMetadata() {
  const lang = await getLang();

  return {
    title:
      lang === "en"
        ? "Blog | Labour Market Place"
        : "দিনলিপি | লেবার মার্কেট প্লেস",
  };
}

function Bangla() {
  return (
    <>
      <section className="mast">
        <p className="console-tag">লেবার মার্কেট প্লেস</p>
        <h1>দিনলিপি</h1>
        <p>
          শ্রমিক আর নিয়োগদাতার জন্য ছোট কিছু কথা। হাতে লেখা, ডেটাবেস থেকে নয়।
        </p>
      </section>

      <div className="wrap read">
        <article className="post">
          <p className="kicker">শ্রমিকদের জন্য</p>
          <h2>কাজ শুরুর আগে মজুরি ঠিক করুন, পরে নয়</h2>
          <p className="byline">৩ মিনিটের পড়া</p>

          <p>
            এই সাইটে সবচেয়ে বেশি যে অভিযোগ আসে, তা হলো দিন শেষে মজুরি কমে
            যাওয়া। প্রায় প্রতিটা ঘটনা একইভাবে শুরু হয় — কেউ মুখে সংখ্যাটা না
            বলতেই কাজ শুরু হয়ে গেছে।
          </p>

          <p>
            হাতিয়ার ধরার আগে যে লোক কাজে নিচ্ছেন তাকে সংখ্যাটা বলে একটা হ্যাঁ
            আদায় করুন। কত দিন চলবে, বৃষ্টি হলে কী হবে, জিজ্ঞেস করুন। খাওয়া বা
            যন্ত্রপাতি দেওয়ার কথা থাকলে সেটাও মুখে বলে নিন। এই সাইটের পোস্টে
            মজুরিটা আগেই লেখা থাকে, তাই ফোনে খুলে দেখিয়ে দিন।
          </p>
        </article>

        <article className="post">
          <p className="kicker">নিয়োগদাতাদের জন্য</p>
          <h2>ভালো পোস্ট দিলে ভালো লোক পাবেন</h2>
          <p className="byline">২ মিনিটের পড়া</p>

          <p>
            যে পোস্টে শুধু লেখা থাকে &ldquo;রাজমিস্ত্রি দরকার&rdquo;, সেটা পড়ে
            থাকে। আর যে পোস্টে কাজের ধরন, দৈনিক মজুরি, কতজন, কত দিন আর ঠিক কোন
            জায়গা — সব লেখা, সেটায় কয়েক ঘণ্টার মধ্যে উত্তর আসে।
          </p>

          <p>
            কাজের কঠিন দিকটা লুকাবেন না। যে শ্রমিক এসে দেখবে কাজটা শোনার চেয়ে
            ভারী, সে চলে যাবে, আর আপনার একটা দিন নষ্ট হবে। ইউনিয়নের নাম নয়,
            সাইটের সবচেয়ে কাছের চেনা জায়গাটার নাম লিখুন — তাহলে পাঁচবার ফোন না
            করেই লোকে পৌঁছাতে পারবে।
          </p>
        </article>

        <article className="post">
          <p className="kicker">এটা কীভাবে চলে</p>
          <h2>আপনার রেটিং কী বোঝায়</h2>
          <p className="byline">২ মিনিটের পড়া</p>

          <p>
            নিয়োগদাতা যখন একটা কাজ শেষ করেন, তিনি যাদের নিয়েছিলেন তাদের পাঁচের
            মধ্যে রেটিং দিতে পারেন আর এক লাইন লিখতে পারেন। সেই রেটিং শ্রমিক
            খুঁজুন পাতায় আপনার কার্ডে দেখা যায়। তাই আপনার জেলায় রাজমিস্ত্রি
            খুঁজতে থাকা নিয়োগদাতা ফোন করার আগেই সেটা দেখেন।
          </p>

          <p>
            যে আপনাকে সত্যিই কাজে নিয়েছে এবং সেই কাজ শেষ হয়েছে, কেবল সে-ই
            রেটিং দিতে পারে, আর এক কাজে একবারই। সময়মতো গেলে আর শুরু করা কাজ শেষ
            করলে রেটিং নিজেই ঠিক হয়ে যায়।
          </p>
        </article>

        <p className="under">আরও লেখা পরে যোগ হবে।</p>
      </div>
    </>
  );
}

function English() {
  return (
    <>
      <section className="mast">
        <p className="console-tag">Labour Market Place</p>
        <h1>Blog</h1>
        <p>
          A few short notes for workers and employers. Written by hand, not
          pulled from the database.
        </p>
      </section>

      <div className="wrap read">
        <article className="post">
          <p className="kicker">For workers</p>
          <h2>Settle the wage before the work starts, not after</h2>
          <p className="byline">3 minute read</p>

          <p>
            The complaint that comes in most often on this site is the wage
            shrinking at the end of the day. Nearly every case starts the same
            way: the work began before anyone said the number out loud.
          </p>

          <p>
            Before you pick up a tool, say the number to the person hiring you
            and get a yes. Ask how many days it runs and what happens if it
            rains. If food or tools are part of the deal, say that out loud too.
            On this site the wage is written in the post, so open it on your
            phone and show it to him.
          </p>
        </article>

        <article className="post">
          <p className="kicker">For employers</p>
          <h2>A good post brings good hands</h2>
          <p className="byline">2 minute read</p>

          <p>
            A post that says only &ldquo;mason needed&rdquo; sits there. A post
            that gives the trade, the daily wage, how many people, how many days
            and exactly where gets answers within a few hours.
          </p>

          <p>
            Do not hide the hard part of the job. A worker who turns up and
            finds the work heavier than it sounded will leave, and you lose a
            day. Write the nearest landmark people actually know, not the union
            name, and they will find it without calling you five times.
          </p>
        </article>

        <article className="post">
          <p className="kicker">How this works</p>
          <h2>What your rating means</h2>
          <p className="byline">2 minute read</p>

          <p>
            When an employer closes a job, he can rate the people he hired out
            of five and leave one line of comment. That rating shows on your
            card on the Find Workers page, so an employer looking for a mason in
            your district sees it before he calls.
          </p>

          <p>
            Only someone who actually hired you, on a job that has been closed,
            can rate you, and only once per job. Turn up on time and finish what
            you start, and the rating takes care of itself.
          </p>
        </article>

        <p className="under">More posts will be added later.</p>
      </div>
    </>
  );
}

export default async function Blog() {
  const lang = await getLang();

  return lang === "en" ? <English /> : <Bangla />;
}
