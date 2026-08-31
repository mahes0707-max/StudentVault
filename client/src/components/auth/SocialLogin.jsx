import { FcGoogle } from "react-icons/fc";

const providers = [
  {
    id: "google",
    name: "Google",
    icon: <FcGoogle size={22} />,
  },
];

export default function SocialLogin({
  onSocialLogin,
  loading = false,
}) {

  const handleSocialLogin = (providerId) => {

    if (providerId === "google") {
      window.location.href =
        "http://localhost:5000/api/auth/google";
      return;
    }

    onSocialLogin?.(providerId);
  };

  return (
    <div className="flex w-full flex-col gap-3">
      {providers.map((provider) => (
        <button
          key={provider.id}
          type="button"
          disabled={loading}
          aria-disabled={loading}
          onClick={() => handleSocialLogin(provider.id)}
          aria-label={`Continue with ${provider.name}`}
          className="group flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/50 hover:bg-white/10 hover:shadow-lg hover:shadow-[#8B5CF6]/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="flex h-6 w-6 items-center justify-center">
            {provider.icon}
          </span>

          <span>Continue with {provider.name}</span>
        </button>
      ))}
    </div>
  );
}