import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaMicrosoft } from "react-icons/fa";

const providers = [
  {
    id: "google",
    name: "Google",
    icon: <FcGoogle size={22} />,
  },
  {
    id: "github",
    name: "GitHub",
    icon: <FaGithub size={20} className="text-white" />,
  },
  {
    id: "microsoft",
    name: "Microsoft",
    icon: <FaMicrosoft size={20} className="text-[#00A4EF]" />,
  },
];

export default function SocialLogin({
  onSocialLogin,
  loading = false,
}) {
  return (
    <div className="flex w-full flex-col gap-3">
      {providers.map((provider) => (
        <button
          key={provider.id}
          type="button"
          disabled={loading}
          aria-disabled={loading}
          onClick={() => onSocialLogin?.(provider.id)}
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