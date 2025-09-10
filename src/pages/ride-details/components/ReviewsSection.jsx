import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ReviewsSection = ({ reviews, driverRating, totalReviews }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filter, setFilter] = useState('all');

  const ratingDistribution = [
    { stars: 5, count: 45, percentage: 75 },
    { stars: 4, count: 12, percentage: 20 },
    { stars: 3, count: 2, percentage: 3 },
    { stars: 2, count: 1, percentage: 2 },
    { stars: 1, count: 0, percentage: 0 }
  ];

  const filteredReviews = filter === 'all' 
    ? reviews 
    : reviews?.filter(review => review?.rating === parseInt(filter));

  const displayedReviews = isExpanded ? filteredReviews : filteredReviews?.slice(0, 3);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-foreground">Reviews & Ratings</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Star" size={16} className="text-warning fill-current" />
          <span className="font-semibold text-foreground">{driverRating}</span>
          <span className="text-sm text-muted-foreground">({totalReviews} reviews)</span>
        </div>
      </div>
      {/* Rating Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="font-medium text-foreground mb-3">Rating Breakdown</h4>
          <div className="space-y-2">
            {ratingDistribution?.map((item) => (
              <div key={item?.stars} className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 w-12">
                  <span className="text-sm text-foreground">{item?.stars}</span>
                  <Icon name="Star" size={12} className="text-warning fill-current" />
                </div>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-warning h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item?.percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">
                  {item?.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium text-foreground mb-3">Review Highlights</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Punctuality</span>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning fill-current" />
                <span className="text-foreground">4.9</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Communication</span>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning fill-current" />
                <span className="text-foreground">4.8</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Vehicle Condition</span>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning fill-current" />
                <span className="text-foreground">4.9</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Overall Experience</span>
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} className="text-warning fill-current" />
                <span className="text-foreground">4.8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Filter Buttons */}
      <div className="flex space-x-2 mb-4">
        {['all', '5', '4', '3', '2', '1']?.map((rating) => (
          <Button
            key={rating}
            variant={filter === rating ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(rating)}
          >
            {rating === 'all' ? 'All' : `${rating} ★`}
          </Button>
        ))}
      </div>
      {/* Reviews List */}
      <div className="space-y-4">
        {displayedReviews?.map((review) => (
          <div key={review?.id} className="border-b border-border pb-4 last:border-b-0">
            <div className="flex items-start space-x-3">
              <Image
                src={review?.reviewer?.photo}
                alt={review?.reviewer?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm text-foreground">
                      {review?.reviewer?.name}
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {[...Array(5)]?.map((_, i) => (
                          <Icon
                            key={i}
                            name="Star"
                            size={12}
                            className={`${
                              i < review?.rating
                                ? 'text-warning fill-current' :'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {review?.date}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {review?.comment}
                </p>
                {review?.driverResponse && (
                  <div className="bg-muted/50 rounded-lg p-3 mt-2">
                    <p className="text-xs font-medium text-foreground mb-1">
                      Driver Response:
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {review?.driverResponse}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Show More Button */}
      {filteredReviews?.length > 3 && (
        <div className="mt-4 text-center">
          <Button
            variant="outline"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Show Less' : `Show All ${filteredReviews?.length} Reviews`}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;