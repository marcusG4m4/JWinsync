import { Link } from "react-router-dom";
import { MapPin, Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import type { Profile } from "@/data/mockProfiles";

interface ProfileCardProps {
  profile: Profile;
  index: number;
}

const ProfileCard = ({ profile, index }: ProfileCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link to={`/profile/${profile.id}`} className="block group">
        <div className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 bg-card">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={profile.photo}
              alt={profile.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-lg font-heading font-semibold text-primary-foreground">
              {profile.name}, {profile.age}
            </h3>
            <div className="flex items-center gap-1 text-primary-foreground/80 text-sm mt-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{profile.city}, {profile.state}</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-0.5 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                {profile.goal}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-accent/90 text-accent-foreground text-xs font-medium">
                {profile.lifestyle}
              </span>
            </div>
          </div>

          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-md">
              <Heart className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors shadow-md">
              <Sparkles className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProfileCard;
