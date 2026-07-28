function Team() {
  const team = [
    {
      id: 1,
      name: "Martina",
      job: "Frontend Developer",
    },
    {
      id: 2,
      name: "Arwa",
      job: "UI/UX Designer",
    },
    {
      id: 3,
      name: "Amira",
      job: "React Developer",
    },
  ];

  return (
    <div className="py-20 px-10 text-center">
      <h2 className="text-4xl font-bold mb-10">Meet Our Team</h2>

      <div className="flex justify-center gap-8 flex-wrap">
        {team.map((member) => (
          <div
            key={member.id}
            className="w-64 bg-white shadow-lg rounded-xl p-6"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-orange-400 text-white flex items-center justify-center text-4xl font-bold mx-auto mb-4">
              {member.name.charAt(0)}
            </div>

            <h3 className="text-xl font-bold">{member.name}</h3>

            <p className="text-gray-500 mt-2">{member.job}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
