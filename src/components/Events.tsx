import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, MapPin, Clock, Users } from 'lucide-react'

const Events: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const upcomingEvents = [
    {
      id: 1,
      title: 'Innovation Workshop',
      date: 'September 15, 2025',
      time: '2:00 PM - 5:00 PM',
      location: 'Innovation Lab, Building A',
      attendees: 45,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop&auto=format',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Networking Mixer',
      date: 'September 22, 2025',
      time: '6:00 PM - 9:00 PM',
      location: 'Student Center Ballroom',
      attendees: 120,
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=250&fit=crop&auto=format',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'Tech Talk: AI & Future',
      date: 'October 3, 2025',
      time: '7:00 PM - 8:30 PM',
      location: 'Auditorium 101',
      attendees: 200,
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop&auto=format',
      status: 'upcoming'
    }
  ]

  const pastEvents = [
    {
      id: 4,
      title: 'Hackathon 2025',
      date: 'August 10-12, 2025',
      time: '48 Hours',
      location: 'Tech Campus',
      attendees: 150,
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop&auto=format',
      status: 'past'
    },
    {
      id: 5,
      title: 'Startup Pitch Competition',
      date: 'July 28, 2025',
      time: '1:00 PM - 6:00 PM',
      location: 'Innovation Hub',
      attendees: 85,
      description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.',
      image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=400&h=250&fit=crop&auto=format',
      status: 'past'
    },
    {
      id: 6,
      title: 'Community Outreach Day',
      date: 'July 15, 2025',
      time: '9:00 AM - 4:00 PM',
      location: 'Local Community Center',
      attendees: 60,
      description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=250&fit=crop&auto=format',
      status: 'past'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        ease: "easeOut"
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const EventCard = ({ event, index }: { event: any, index: number }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-card overflow-hidden group cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            event.status === 'upcoming' 
              ? 'bg-primary-500 text-white' 
              : 'bg-gray-600 text-gray-200'
          }`}>
            {event.status === 'upcoming' ? 'Upcoming' : 'Past Event'}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
          {event.title}
        </h3>
        
        <p className="text-gray-300 mb-4 leading-relaxed">
          {event.description}
        </p>
        
        <div className="space-y-2 text-sm text-gray-400">
          <div className="flex items-center space-x-2">
            <Calendar size={16} />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={16} />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Users size={16} />
            <span>{event.attendees} attendees</span>
          </div>
        </div>
      </div>
    </motion.div>
  )

  return (
    <section id="events" className="py-20 lg:py-32 relative">
      <div className="container-max section-padding">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            Events & Activities
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Join us for exciting events, workshops, and networking opportunities that bring our community together.
          </motion.p>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mb-20"
        >
          <motion.h3
            variants={itemVariants}
            className="text-3xl font-bold text-white mb-8 text-center"
          >
            Upcoming Events
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {upcomingEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </motion.div>
        </motion.div>

        {/* Past Events */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.h3
            variants={itemVariants}
            className="text-3xl font-bold text-white mb-8 text-center"
          >
            Past Events
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {pastEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </motion.div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
          className="mt-20 text-center"
        >
          <div className="glass-card p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-6 text-white">Want to Host an Event?</h3>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Have an idea for an event or workshop? We'd love to hear from you and help make it happen!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-lg px-8 py-4"
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Events
