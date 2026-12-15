"use client";

import { useState } from "react";
import { Search, MapPin, X } from "lucide-react";

export default function EmployerCandidateList() {
  const [male, setMale] = useState(true);
  const [female, setFemale] = useState(true);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [locationText, setLocationText] = useState("");
  const [jobFamily, setJobFamily] = useState("");

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const clearAll = () => {
    setQuery("");
    setLocationText("");
    setJobFamily("");
    setMale(true);
    setFemale(true);
    setSelectedSkills([]);
  };

  const candidates = [
    { id: 1, name: "K. Pradeep Kishor", initial: "P", company: "SkillKwizz", skills: ["C#", "Java", "SQL"], percentile: 85, location: "Bangalore", gender: "male", family: "software", color: "bg-green-600" },
    { id: 2, name: "Manoj", initial: "M", company: "SkillKwizz", skills: ["Java", "SQL"], percentile: 82, location: "Bangalore", gender: "male", family: "software", color: "bg-yellow-600" },
    { id: 3, name: "Kavya", initial: "K", company: "SkillKwizz", skills: ["Python", "SQL"], percentile: 90, location: "Chennai", gender: "female", family: "data", color: "bg-teal-600" },
    { id: 4, name: "Ravi", initial: "R", company: "SkillKwizz", skills: ["C#", "Python"], percentile: 78, location: "Hyderabad", gender: "male", family: "software", color: "bg-blue-800" },
    { id: 5, name: "Anita", initial: "A", company: "SkillKwizz", skills: ["Java", "Python"], percentile: 88, location: "Bangalore", gender: "female", family: "design", color: "bg-pink-600" },
  ];

  const q = query.trim().toLowerCase();
  const loc = locationText.trim().toLowerCase();
  const visible = candidates.filter((c) => {
    if (c.gender === "male" && !male) return false;
    if (c.gender === "female" && !female) return false;
    if (selectedSkills.length && !selectedSkills.some((sk) => c.skills.includes(sk))) return false;
    if (q && !(c.name.toLowerCase().includes(q) || c.skills.some((sk) => sk.toLowerCase().includes(q)))) return false;
    if (loc && !c.location.toLowerCase().includes(loc)) return false;
    if (jobFamily && c.family !== jobFamily) return false;
    return true;
  });

  return (
    <div className="text-white">
      {/* Search Bar */}
      <div className="bg-[#1a2b4a] rounded-full overflow-hidden mb-6">
        <div className="grid grid-cols-4">
          <div className="col-span-1 flex items-center px-4 py-3 border-r border-gray-600">
            <Search className="w-5 h-5 mr-2 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Candidate Name/Skill"
              className="bg-transparent w-full focus:outline-none text-white"
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                <X className="w-4 h-4 text-gray-300 hover:text-white" />
              </button>
            )}
          </div>
          <div className="flex items-center px-4 py-3 border-r border-gray-600">
            <MapPin className="w-5 h-5 mr-2 text-gray-400" />
            <input
              type="text"
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full focus:outline-none text-white"
            />
            {locationText && (
              <button type="button" aria-label="Clear location" onClick={() => setLocationText("")}>
                <X className="w-4 h-4 text-gray-300 hover:text-white" />
              </button>
            )}
          </div>
          <div className="flex items-center px-4 py-3 border-r border-gray-600">
            <div className="relative w-full">
              <select value={jobFamily} onChange={(e) => setJobFamily(e.target.value)} className="w-full bg-transparent appearance-none focus:outline-none text-white">
                <option className="text-black" value="">Job Family</option>
                <option className="text-black" value="software">Software Development</option>
                <option className="text-black" value="data">Data Science</option>
                <option className="text-black" value="design">Design</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <button onClick={clearAll} className="text-white hover:text-gray-300">Clear</button>
            <button className="bg-[#00bcd4] text-white px-6 py-1 rounded-full hover:bg-[#00a5bb]">
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="col-span-1">
          <div className="bg-[#4a63b3] rounded-lg overflow-hidden">
            <div className="bg-[#4a63b3] p-4 text-xl font-medium">Filter</div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Gender</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="male"
                    checked={male}
                    onChange={() => setMale(!male)}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="male">Male</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="female"
                    checked={female}
                    onChange={() => setFemale(!female)}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="female">Female</label>
                </div>
              </div>
            </div>

            <div className="border-t border-blue-400 p-4">
              <h3 className="text-lg mb-3">Skills</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="csharp"
                    checked={selectedSkills.includes("C#")}
                    onChange={() => toggleSkill("C#")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="csharp">C#</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="java"
                    checked={selectedSkills.includes("Java")}
                    onChange={() => toggleSkill("Java")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="java">Java</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="sql"
                    checked={selectedSkills.includes("SQL")}
                    onChange={() => toggleSkill("SQL")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="sql">SQL</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="python"
                    checked={selectedSkills.includes("Python")}
                    onChange={() => toggleSkill("Python")}
                    className="w-4 h-4 mr-2"
                  />
                  <label htmlFor="python">Python</label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="col-span-3 space-y-4">
          {visible.length === 0 && (
            <p className="text-center py-8">No candidates match your filters.</p>
          )}
          {visible.map((candidate) => (
            <div key={candidate.id} className="bg-[#4a63b3]/80 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div
                    className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-2xl font-bold mr-4`}
                  >
                    {candidate.initial}
                  </div>
                  <div>
                    <h3 className="text-xl font-medium">{candidate.name}</h3>
                    <p className="text-gray-300">{candidate.company}</p>
                    <div className="flex items-center mt-1">
                      <p className="text-sm">
                        Skills: {candidate.skills.join(", ")}
                      </p>
                      <div className="mx-4 h-4 border-l border-gray-400"></div>
                      <p className="text-sm">
                        Percentile Score: {candidate.percentile}
                      </p>
                      <div className="mx-4 h-4 border-l border-gray-400"></div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <p className="text-sm">{candidate.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <a href="/dummy.pdf" download className="bg-[#00bcd4] text-white px-4 py-2 rounded-lg hover:bg-[#00a5bb]">
                  View Report
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}