type Props = {
  selectedUser: string;
  setSelectedUser: (user: string) => void;
};

export default function ChatList({
  selectedUser,
  setSelectedUser,
}: Props) {
  const users = [
    {
      name: "Apollo Hospitals",
      lastMessage: "Looking for ICU Nurse",
    },
    {
      name: "Aster Medcity",
      lastMessage: "Interview scheduled",
    },
    {
      name: "Lakeshore Hospital",
      lastMessage: "Resume received",
    },
  ];

  return (
    <div className="w-[350px] border-r bg-white h-screen">
      <div className="p-5">
        <input
          type="text"
          placeholder="Search..."
          className="w-full border border-gray-500 rounded-xl p-3"
        />
      </div>

      {users.map((user, index) => (
        <div
          key={index}
          onClick={() =>
            setSelectedUser(user.name)
          }
          className={`p-4 border-b cursor-pointer ${
            selectedUser === user.name
              ? "bg-green-100"
              : "hover:bg-gray-100"
          }`}
        >
          <h3 className="font-semibold">
            {user.name}
          </h3>

          <p className="text-sm text-gray-500">
            {user.lastMessage}
          </p>
        </div>
      ))}
    </div>
  );
}